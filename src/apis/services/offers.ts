import api from "..";
import { PaginatedResponse } from "../types/general";
import { GetOffersParams, Offer } from "../types/offers";

export const offersApi = api.injectEndpoints({
  endpoints: (build) => ({
    getOffers: build.query<PaginatedResponse<Offer>, GetOffersParams>({
      query: (params) => ({
        url: "/offer/",
        params: { ordering: "-id", ...params },
      }),
      forceRefetch: () => true,
    }),

    getOffer: build.query<Offer, string>({
      query: (slug) => ({
        url: `/offer/${slug}/`,
      }),
      forceRefetch: () => true,
    }),
  }),
});

export const { useGetOffersQuery, useGetOfferQuery } = offersApi;
