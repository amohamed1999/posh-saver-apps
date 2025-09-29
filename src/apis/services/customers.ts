import api from "..";
import {
  Card,
  CardPostRequest,
  Customer,
  CustomerPostRerquest,
  CustomerRegisterPostRerquest,
  GetCustomersParams,
} from "../types/customers";
import { PaginatedResponse } from "../types/general";

export const customersApi = api.injectEndpoints({
  endpoints: (build) => ({
    getCustomers: build.query<PaginatedResponse<Customer>, GetCustomersParams>({
      query: (params) => ({
        url: "/customers/",
        params: { ordering: "-id", ...params },
      }),
      forceRefetch: () => true,
      providesTags: ["Customers"],
    }),

    getCustomer: build.query<Customer, string>({
      query: (id) => ({
        url: `/customers/${id}/`,
      }),
      forceRefetch: () => true,
    }),

    addCustomer: build.mutation<Customer, CustomerPostRerquest>({
      query: (body) => ({
        url: "/customers/",
        method: "POST",
        body,
      }),
    }),
    customerRegister: build.mutation<Customer, CustomerRegisterPostRerquest>({
      query: (body) => ({
        url: "/customers/customer_register/",
        method: "POST",
        body,
      }),
    }),

    updateCustomer: build.mutation<
      Customer,
      [id: string, body: Partial<Customer>]
    >({
      query: ([id, body]) => ({
        url: `/customers/${id}/`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Customers"],
    }),

    updateCard: build.mutation<Card, [id: string, body: CardPostRequest]>({
      query: ([id, body]) => ({
        url: `/cards/${id}/`,
        method: "PATCH",
        body,
      }),
    }),

    deleteCustomer: build.mutation<Customer, string>({
      query: (id) => ({
        url: `/customers/${id}/`,
        method: "DELETE",
      }),
    }),

    deleteCustomersBulk: build.mutation<any, string>({
      query: (ids) => ({
        url: `/customers/delete_bulk/?ids=${ids}`,
        method: "DELETE",
      }),
    }),

    renewCustomerCard: build.mutation<
      { payment_link: string },
      { card_id: string }
    >({
      query: (body) => ({
        url: `/customers/renew_customer_card/`,
        method: "POST",
        body,
      }),
    }),

    deleteMyAccount: build.mutation<unknown, void>({
      query: () => ({
        url: "/users/delete_me/",
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetCustomersQuery,
  useGetCustomerQuery,
  useLazyGetCustomerQuery,
  useAddCustomerMutation,
  useCustomerRegisterMutation,
  useUpdateCustomerMutation,
  useDeleteCustomerMutation,
  useDeleteCustomersBulkMutation,
  useUpdateCardMutation,
  useRenewCustomerCardMutation,
  useDeleteMyAccountMutation,
} = customersApi;
