import notificationRedirectionPath from "@/constants/notificationRedirectionPath";
import { NotificationData } from "@/types/notification";
import { ExpoRouter } from "expo-router/types/expo-router";

export default function handleNotificationRedirection(
  notificationData: NotificationData,
  router: ExpoRouter.Router
) {
  if (!notificationData?.notification_type) return;

  if (router && notificationData) {
    router.push(
      notificationRedirectionPath[notificationData?.notification_type](
        notificationData?.id
      )
    );
  }
}
