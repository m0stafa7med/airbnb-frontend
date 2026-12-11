import {BathsVO, BedroomsVO, BedsVO, DescriptionVO, GuestsVO, PriceVO, TitleVO} from "./listing-vo.model";
import {CategoryName} from "../../layout/navbar/category/category.model";
import {NewListingPicture} from "./picture.model";

export interface NewListingInfo {
  guests: GuestsVO,
  bedrooms: BedroomsVO,
  beds: BedsVO,
  baths: BathsVO
}

export interface NewListing {
  category: CategoryName,
  location: string,
  infos: NewListingInfo,
  pictures: Array<NewListingPicture>,
  description: Description,
  price: PriceVO
}

export interface Description {
  title: TitleVO,
  description: DescriptionVO
}

export interface CreatedListing {
  publicId: string
}

export interface DisplayPicture {
  file?: string,
  fileContentType?: string,
  isCover?: boolean,
  url?: string
}

/**
 * CSS background-image value for a picture. The API now returns a cacheable
 * image URL; inline base64 is kept only as a fallback.
 */
export function pictureBackground(picture: DisplayPicture | undefined): string {
  if (!picture) return 'none';
  if (picture.url) return `url("${picture.url}")`;
  return `url(data:${picture.fileContentType};base64,${picture.file})`;
}

export interface CardListing {
  price: PriceVO,
  location: string,
  cover: DisplayPicture,
  bookingCategory: CategoryName,
  publicId: string,
  loading: boolean
}

export interface Listing {
  description: Description,
  pictures: Array<DisplayPicture>,
  infos: NewListingInfo,
  price: PriceVO,
  category: CategoryName,
  location: string,
  landlord: LandlordListing
}

export interface LandlordListing {
  firstname: string,
  imageUrl: string,
}
