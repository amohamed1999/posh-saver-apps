export interface GetAccommodationsParams {
  page_size: number | string;
  search?: string;
  page?: number | string;
  country_id?: string;
  city_id?: string;
  service_type?: string;
  accomodation_type?: string;
}

export interface Country {
  country_card_code: string;
  id: number;
  mobile_code: string;
  name: string;
}
export interface City {
  country: number;
  id: number;
  name: string;
}
export interface Accommodations {
  id?: number;
  service_type: string;
  accomodation_type: string;
  name: string;
  address: string;
  rating: number;
  place_policies: string;
  country: Country | number;
  city: City | number;
  created_on: string;
  modified_on: string;
}
