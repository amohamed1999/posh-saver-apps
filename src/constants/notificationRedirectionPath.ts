import { PushNotificationType } from "@/apis/types/notifications";

const notificationRedirectionPath: Record<
  PushNotificationType,
  (id?: number) => string
> = {
  quotation: (id) => `/profile/quotations/${id}`,
  confirmation: (id) => `/profile/confirmations/${id}`,
  chat: () => "/profile/chat",
  offer: (id) => `/profile/offers/${id}`,
};

export default notificationRedirectionPath;
