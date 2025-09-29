import { Country } from "./countries";

export interface City {
  id: number;
  name: string;
  country: Omit<Country, "cities">;
}

export interface GetCitiesParams {
  page?: number;
  page_size?: number;
  search?: string;
}
