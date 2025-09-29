import { PushNotificationType } from "@/apis/types/notifications";

export interface NotificationData {
  notification_type: PushNotificationType;
  id: number;
}
