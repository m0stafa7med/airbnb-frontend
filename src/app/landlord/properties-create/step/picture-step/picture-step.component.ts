import {Component, EventEmitter, input, Output} from '@angular/core';
import {FontAwesomeModule} from "@fortawesome/angular-fontawesome";
import {InputTextModule} from "primeng/inputtext";
import {ButtonModule} from "primeng/button";
import {NewListingPicture} from "../../../model/picture.model";
import {compressImage} from "./compress-image";

@Component({
  selector: 'app-picture-step',
  standalone: true,
  imports: [FontAwesomeModule, InputTextModule, ButtonModule],
  templateUrl: './picture-step.component.html',
  styleUrl: './picture-step.component.scss'
})
export class PictureStepComponent {

  pictures = input.required<Array<NewListingPicture>>();

  @Output()
  picturesChange = new EventEmitter<Array<NewListingPicture>>();

  @Output()
  stepValidityChange = new EventEmitter<boolean>();

  extractFileFromTarget(target: EventTarget | null) {
    const htmlInputTarget = target as HTMLInputElement;
    if (target === null || htmlInputTarget.files === null) {
      return null;
    }
    return htmlInputTarget.files;
  }

  async onUploadNewPicture(target: EventTarget | null) {
    const picturesFileList = this.extractFileFromTarget(target);
    if (picturesFileList === null) return;

    const incoming: File[] = [];
    for (let i = 0; i < picturesFileList.length; i++) {
      const picture = picturesFileList.item(i);
      if (picture !== null) incoming.push(picture);
    }

    // Compress in parallel — large PNG screenshots (3-5 MB each) become
    // ~300-500 KB JPEGs, keeping the multipart payload small enough to
    // fit comfortably in the reverse-proxy upload window.
    const compressed = await Promise.all(incoming.map(file => compressImage(file)));

    for (const file of compressed) {
      this.pictures().push({
        file,
        urlDisplay: URL.createObjectURL(file),
      });
    }
    this.picturesChange.emit(this.pictures());
    this.validatePictures();
  }

  private validatePictures() {
    if (this.pictures().length >= 5) {
      this.stepValidityChange.emit(true);
    } else {
      this.stepValidityChange.emit(false);
    }
  }

  onTrashPicture(pictureToDelete: NewListingPicture) {
    const indexToDelete = this.pictures().findIndex(picture => picture.file.name === pictureToDelete.file.name);
    this.pictures().splice(indexToDelete, 1);
    this.validatePictures();
  }
}
