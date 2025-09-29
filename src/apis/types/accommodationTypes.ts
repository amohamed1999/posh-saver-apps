export interface GetAccommodationsTypesParams {
  page_size: number | string;
  search?: string;
  page?: number | string;
  role?: string;
}

export interface AccommodationsTypes {
  id?: number;
  created_on?: string;
  modified_on?: string;
  name: string;
}
