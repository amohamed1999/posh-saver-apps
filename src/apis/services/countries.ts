import api from "..";
import {
  AllCountriesItem,
  Country,
  GetCountriesParams,
} from "../types/countries";
import { PaginatedResponse } from "../types/general";

export const countriesApi = api.injectEndpoints({
  endpoints: (build) => ({
    getCountries: build.query<PaginatedResponse<Country>, GetCountriesParams>({
      query: (params) => ({
        url: "/countries/",
        params: { ...params },
      }),
      forceRefetch: () => true,
    }),

    getCountry: build.query<Country, string>({
      query: (id) => ({
        url: `/countries/${id}`,
      }),
      forceRefetch: () => true,
    }),

    getAllCountries: build.query<AllCountriesItem[], void>({
      query: () => ({
        url: "/all-countries/",
      }),
      forceRefetch: () => true,
    }),
  }),
});

export const {
  useGetCountriesQuery,
  useLazyGetCountriesQuery,
  useGetCountryQuery,
  useLazyGetCountryQuery,
  useGetAllCountriesQuery,
} = countriesApi;
