import api from "..";
import { Currencies } from "../types/currency";
import { PaginatedResponse } from "../types/general";
import {
  Invoice,
  InvoiceAttachment,
  GetInvoicesParams,
} from "../types/invoice";

export const invoicesApi = api.injectEndpoints({
  endpoints: (build) => ({
    getInvoiceById: build.query<Invoice, number>({
      query: (id) => ({
        url: `/invoices/${id}/`,
      }),
    }),

    getInvoiceByStatus: build.query<
      PaginatedResponse<Invoice>,
      GetInvoicesParams
    >({
      query: (params) => {
        const queryString = new URLSearchParams(
          params as Record<string, string>
        ).toString();
        return {
          url: `/invoices/?${queryString}`,
        };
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
  useGetInvoiceByStatusQuery,
} = invoicesApi;
