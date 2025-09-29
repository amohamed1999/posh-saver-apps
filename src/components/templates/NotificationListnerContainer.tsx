import { ReactNode, useEffect, useRef } from "react";
import * as Notifications from "expo-notifications";
import { useSelector } from "react-redux";
import useNotificationsToken from "@/hooks/useNotificationsToken";
import { RootState } from "@/redux";
import { usePostExpoIdMutation } from "@/apis/services/auth";
import { useRouter } from "expo-router";
import { NotificationData } from "@/types/notification";
import handleNotificationRedirection from "@/utils/handleNotificationRedirection";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function NotificationListnerContainer({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();

  const notificationListener = useRef<Notifications.Subscription | undefined>();
  const responseListener = useRef<Notifications.Subscription | undefined>();

  // GETTING NOTIFICATION DEVICE TOKEN AND SEND IT TO BACKEND
  const deviceToken = useNotificationsToken();
  const token = useSelector((state: RootState) => state.auth.token);
  const [postExpoId] = usePostExpoIdMutation();

  useEffect(() => {
    if (!token) return;
    if (!deviceToken) return;

    postExpoId({
      registration_id: deviceToken,
    })
      .unwrap()
      .then(() => {
        console.log("POSTING DEVICE TOKEN", token);
      })
      .catch((err) => {
        console.log("ERROR POSTING DEVICE TOKEN", err);
      });
  }, [token, deviceToken]);

  // LISTNERS FOR NOTIFICATIONS
  useEffect(() => {
    // Getting notification
    notificationListener.current =
      Notifications.addNotificationReceivedListener(() => {
        // nothing here
      });

    // Opening notification
    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        const notificationData = response?.notification?.request?.content
          ?.data as NotificationData;

        handleNotificationRedirection(notificationData, router);
      });

    return () => {
      if (notificationListener?.current) {
        Notifications?.removeNotificationSubscription?.(
          notificationListener.current
        );
      }

      if (responseListener?.current) {
        Notifications?.removeNotificationSubscription?.(
          responseListener.current
        );
      }
    };
  }, []);

  // FOR OPENING NOTIFICATION WHILE CLOSE APP
  const lastNotificationResponse = Notifications.useLastNotificationResponse();
  useEffect(() => {
    if (!lastNotificationResponse) return;

    const notificationData = lastNotificationResponse?.notification?.request
      ?.content?.data as NotificationData;

    handleNotificationRedirection(notificationData, router);
  }, [lastNotificationResponse]);

  return children;
}
