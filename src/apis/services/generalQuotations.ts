import api from "..";
import { PaginatedResponse } from "../types/general";
import { AccommodationQuotation } from "../types/accommodationQuotation";
import { FlightQuotation } from "../types/flightQuotation";
import {
  GeneralQuotation,
  GeneralQuotationGetReq,
  GetGeneralQuotationParams,
} from "../types/generalQuotations";

export const generalQuotationsApi = api.injectEndpoints({
  endpoints: (build) => ({
    getGeneralQuotations: build.query<
      PaginatedResponse<GeneralQuotationGetReq>,
      GetGeneralQuotationParams
    >({
      query: (params) => ({
        url: "/general-quotations/",
        params: { ordering: "-id", ...params },
      }),
      forceRefetch: () => true,
    }),

    getGeneralQuotation: build.query<GeneralQuotationGetReq, string>({
      query: (id) => ({
        url: `/general-quotations/${id}/`,
      }),
      forceRefetch: () => true,
    }),

    addGeneralQuotation: build.mutation<
      Pick<
        GeneralQuotationGetReq,
        "id" | "quotation_id" | "created_on" | "agent" | "customer" | "country"
      >,
      GeneralQuotation
    >({
      query: (body) => ({
        url: "/general-quotations/",
        method: "POST",
        body,
      }),
    }),

    updateGeneralQuotation: build.mutation<
      GeneralQuotation,
      [id: string, body: Omit<GeneralQuotation, "created_on">]
    >({
      query: ([id, body]) => ({
        url: `/general-quotations/${id}/`,
        method: "PATCH",
        body,
      }),
    }),

    requestcancelationQuotation: build.mutation<GeneralQuotation, any>({
      query: (id) => ({
        url: `/general-quotations/${id}/request_cancellation/`,
        method: "PATCH",
      }),
    }),

    deleteGeneralQuotation: build.mutation<GeneralQuotation, string>({
      query: (id) => ({
        url: `/general-quotations/${id}/`,
        method: "DELETE",
      }),
    }),

    deleteGeneralQuotationsBulk: build.mutation<any, string>({
      query: (ids) => ({
        url: `/general-quotations/delete_bulk/?ids=${ids}`,
        method: "DELETE",
      }),
    }),

    addOrEditQuotations: build.mutation<
      any,
      (
        | Partial<Omit<AccommodationQuotation, "id">>
        | Partial<Omit<FlightQuotation, "id">>
      )[]
    >({
      query: (body) => ({
        url: "/quotations/",
        method: "PATCH",
        body,
      }),
    }),

    approveQuotationWalletDeduction: build.mutation<void, string>({
      query: (id) => ({
        url: `/general-quotations/${id}/approve_quotation/`,
        method: "PATCH",
        body: {
          is_approved: true,
        },
      }),
    }),
  }),
});

export const {
  useGetGeneralQuotationsQuery,
  useGetGeneralQuotationQuery,
  useRequestcancelationQuotationMutation,
  useAddGeneralQuotationMutation,
  useUpdateGeneralQuotationMutation,
  useDeleteGeneralQuotationMutation,
  useDeleteGeneralQuotationsBulkMutation,
  useAddOrEditQuotationsMutation,
  useApproveQuotationWalletDeductionMutation,
} = generalQuotationsApi;
