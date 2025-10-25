import api from "..";
import {
  Benefit,
  CompanyMembership,
  Condition,
  GeneralBenefit,
  GetCompanyMembershipsParams,
  GetMembershipsParams,
  Membership,
} from "../types/memberships";
import { PaginatedResponse } from "../types/general";

export const membershipsApi = api.injectEndpoints({
  endpoints: (build) => ({
    getMemberships: build.query<
      PaginatedResponse<Membership>,
      GetMembershipsParams
    >({
      query: (params) => ({
        url: "/membership/",
        params: { ordering: "-id", ...params },
      }),
      forceRefetch: () => true,
    }),

    addCompanyMemberships: build.mutation<
      any,
      Omit<CompanyMembership, "membership_name" | "company_name" | "id">[]
    >({
      query: (body) => ({
        url: "/company-membership/",
        method: "POST",
        body,
      }),
    }),

    updateCompanyMemberships: build.mutation<
      any,
      Omit<
        CompanyMembership,
        "membership" | "company" | "membership_name" | "company_name"
      >[]
    >({
      query: (body) => ({
        url: "/company-membership/update_bulk/",
        method: "PATCH",
        body,
      }),
    }),

    getMembership: build.query<Membership, string>({
      query: (id) => ({
        url: `/membership/${id}/`,
      }),
      forceRefetch: () => true,
    }),

    addMembership: build.mutation<Omit<Membership, "benefits">, FormData>({
      query: (body) => ({
        url: "/membership/",
        method: "POST",
        body,
      }),
    }),

    deleteMembership: build.mutation<any, string>({
      query: (id) => ({
        url: `/membership/${id}/`,
        method: "DELETE",
      }),
    }),

    deleteMembershipsBulk: build.mutation<any, string>({
      query: (ids) => ({
        url: `/membership/delete_bulk/?ids=${ids}`,
        method: "DELETE",
      }),
    }),

    addBenefits: build.mutation<Benefit, Omit<Benefit, "id">[]>({
      query: (body) => ({
        url: "/membership-benefit/",
        method: "POST",
        body,
      }),
    }),

    addConditions: build.mutation<Condition, Omit<Condition, "id">[]>({
      query: (body) => ({
        url: "/membership-benefit-condition/",
        method: "POST",
        body,
      }),
    }),

    updateMembership: build.mutation<Membership, [id: string, body: FormData]>({
      query: ([id, body]) => ({
        url: `/membership/${id}/`,
        method: "PATCH",
        body,
      }),
    }),

    updateBenefitsBulk: build.mutation<any, Benefit[]>({
      query: (body) => ({
        url: `/membership-benefit/update_bulk/`,
        method: "PATCH",
        body,
      }),
    }),

    getMembershipTypes: build.query<
      PaginatedResponse<Membership>,
      GetMembershipsParams
    >({
      query: (params) => ({
        url: "/membership/gto_memberships/",
        params: { ...params },

        // url: "/website-membership/",
        // params: { company_slug: "poshsaver", ordering: "-price", ...params },
      }),
      forceRefetch: () => true,
    }),

    getCompanyMemberships: build.query<
      PaginatedResponse<CompanyMembership>,
      GetCompanyMembershipsParams
    >({
      query: () => ({
        url: "/company-membership/",
      }),
    }),

    getGeneralBenefits: build.query<GeneralBenefit[], void>({
      query: () => ({
        url: "/general-benefit/",
        params: { ordering: "id" },
      }),
      forceRefetch: () => true,
      providesTags: ["generalBenefits"],
    }),
  }),
});

export const {
  useGetMembershipsQuery,
  useAddCompanyMembershipsMutation,
  useUpdateCompanyMembershipsMutation,
  useGetMembershipQuery,
  useAddMembershipMutation,
  useAddBenefitsMutation,
  useAddConditionsMutation,
  useDeleteMembershipMutation,
  useDeleteMembershipsBulkMutation,
  useUpdateMembershipMutation,
  useGetCompanyMembershipsQuery,
  useLazyGetMembershipQuery,
  useGetMembershipTypesQuery,
  useUpdateBenefitsBulkMutation,
  useGetGeneralBenefitsQuery,
} = membershipsApi;
