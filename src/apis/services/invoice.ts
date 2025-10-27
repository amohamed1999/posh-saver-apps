import getSerializedQueryArgs from "@/utils/getSerializedQueryArgs";
import api from "..";
import { PaginatedResponse } from "../types/general";
import {
  Invoice,
  InvoiceAttachment,
  GetInvoicesParams,
} from "../types/invoice";
import infintyPaginationMergeHandler from "@/utils/infintyPaginationMergeHandler";

export const invoicesApi = api.injectEndpoints({
  endpoints: (build) => ({
    getInvoiceById: build.query<Invoice, number>({
      query: (id) => ({
        url: `/invoices/${id}/`,
      }),
    }),

    getInvoices: build.query<
      PaginatedResponse<Invoice>,
      GetInvoicesParams
    >({
      query: (params) => {
        return {
          url: `/invoices/`,
          params,
        };
      },
      serializeQueryArgs: getSerializedQueryArgs,
            merge: infintyPaginationMergeHandler,
            forceRefetch({ currentArg, previousArg }) {
              return (
                currentArg?.page !== previousArg?.page
              );
            },
    }),

    createInvoice: build.mutation<Invoice, FormData>({
      query: (formData) => ({
        url: `/invoices/`,
        method: "POST",
        body: formData,
      }),
    }),
  }),
});

export const {
  useGetInvoiceByIdQuery,
  useCreateInvoiceMutation,
  useGetInvoicesQuery,
} = invoicesApi;
