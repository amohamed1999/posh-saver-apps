export type PushNotificationType =
  | "quotation"
  | "confirmation"
  | "chat"
  | "offer";

export interface Notification {
  id: number;
  title: string;
  description: string;
  date: string;
  body: {
    id: number;
    notification_type: PushNotificationType;
  };
  is_seen?: boolean;
  is_clicked?: boolean;
  is_action_taken?: boolean;
}

export interface UnreadNotiIndicators {
  id?: number;
  quotation: boolean;
  confirmation: boolean;
  chat: boolean;
  offer: boolean;
}
