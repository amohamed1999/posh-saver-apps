export interface Offer {
  id?: number;
  title: string;
  slug: string;
  text: string;
  terms_and_conditions: string;
  image: string;
}

export interface GetOffersParams {
  page?: number;
  page_size?: number;
}
