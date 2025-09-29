import api from "..";
import { SiteConfig } from "../types/siteconfig";

export const siteconfigApi = api.injectEndpoints({
  endpoints: (build) => ({
    getSiteConfig: build.query<SiteConfig, void>({
      query: () => ({
        url: "/site-config/",
      }),
      forceRefetch: () => true,
    }),
  }),
});

export const { useGetSiteConfigQuery } = siteconfigApi;
