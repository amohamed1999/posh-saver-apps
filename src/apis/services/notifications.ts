import infintyPaginationMergeHandler from "@/utils/infintyPaginationMergeHandler";
import getSerializedQueryArgs from "@/utils/getSerializedQueryArgs";
import api from "..";
import { PaginatedResponse } from "../types/general";
import {
  Notification,
  PushNotificationType,
  UnreadNotiIndicators,
} from "../types/notifications";

export const notificatinosApi = api.injectEndpoints({
  endpoints: (build) => ({
    getNotifications: build.query<
      PaginatedResponse<Notification>,
      {
        page: number;
        page_size?: number;
        notification_type?: Omit<PushNotificationType, "chat">;
      }
    >({
      query: (params) => ({
        url: "/notifications/",
        params,
      }),
      serializeQueryArgs: getSerializedQueryArgs,
      merge: infintyPaginationMergeHandler,
      forceRefetch({ currentArg, previousArg }) {
        return (
          currentArg?.page !== previousArg?.page ||
          currentArg?.notification_type !== previousArg?.notification_type
        );
      },
    }),

    getUnreadNotiIndicators: build.query<UnreadNotiIndicators, void>({
      query: () => ({
        url: "/unread-noti-indicators/",
      }),
      forceRefetch: () => true,
    }),

    updateUnreadNotiIndicators: build.mutation<
      unknown,
      Partial<UnreadNotiIndicators>
    >({
      query: (body) => ({
        url: "/unread-noti-indicators/mark_as_read/",
        method: "PATCH",
        body,
      }),
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useGetUnreadNotiIndicatorsQuery,
  useUpdateUnreadNotiIndicatorsMutation,
} = notificatinosApi;
