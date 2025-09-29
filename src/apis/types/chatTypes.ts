export interface Conversation {
  id: number;
  unread_count: number;
  name: string;
  created_at: string;
  customer: number;
  agents: { id: number; name: string }[];
  customer_phone?: string;
  membership_name?: string;
  last_read_message: number | null;
  mentioned_messages?: number[];
}

export interface PostCustomerMessage {
  id?: number;
  chat?: number;
  picture?: string;
  text?: string;
}

export interface ChatMessage {
  id?: number;
  action_type?: "add" | "indicator" | "edit" | "delete";
  replying_to?: number | ChatMessage;
  user_name?: string;
  picture?: string;
  pictures?: string[];
  file?: string;
  files?: string[];
  text?: string;
  created_at?: string;
  user?: number;
  chat: number;
  reactions_count?: number;
  top_reacts?: string[];
  isUnread?: boolean;
  my_react?: string;
  mentions?: { name: string; user: number; position_indexes: string[] }[];
}

export interface StartChatMessage {
  id: number;
}

export interface MessageReact {
  id: number;
  name: string;
  react: string;
  message: number;
}
