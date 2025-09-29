import api from "..";
import { PaginatedResponse } from "../types/general";
import {
  AccommodationsTypes,
  GetAccommodationsTypesParams,
} from "../types/accommodationTypes";

export const accommodationsApi = api.injectEndpoints({
  endpoints: (build) => ({
    getAccommodationTypes: build.query<
      PaginatedResponse<AccommodationsTypes>,
      GetAccommodationsTypesParams
    >({
      query: (params) => ({
        url: "/accomodation-types/",
        params: { ordering: "-id", ...params },
      }),
      forceRefetch: () => true,
    }),

    getAccommodationType: build.query<AccommodationsTypes, string>({
      query: (id) => ({
        url: `/accomodation-types/${id}/`,
      }),
      forceRefetch: () => true,
    }),

    addAccommodationType: build.mutation<
      any,
      Pick<AccommodationsTypes, "name">
    >({
      query: (body) => ({
        url: "/accomodation-types/",
        method: "POST",
        body,
      }),
    }),

    updateAccommodationType: build.mutation<
      AccommodationsTypes,
      [id: string, body: AccommodationsTypes]
    >({
      query: ([id, body]) => ({
        url: `/accomodation-types/${id}/`,
        method: "PATCH",
        body,
      }),
    }),
    deleteAccommodationType: build.mutation<AccommodationsTypes, string>({
      query: (id) => ({
        url: `/accomodation-types/${id}/`,
        method: "DELETE",
      }),
    }),

    deleteAccommodationTypesBulk: build.mutation<any, string>({
      query: (ids) => ({
        url: `/accomodation-types/delete_bulk/?ids=${ids}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetAccommodationTypesQuery,
  useGetAccommodationTypeQuery,
  useAddAccommodationTypeMutation,
  useUpdateAccommodationTypeMutation,
  useDeleteAccommodationTypeMutation,
  useDeleteAccommodationTypesBulkMutation,
} = accommodationsApi;
