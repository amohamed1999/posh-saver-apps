import api from "..";
import {
  ChatMessage,
  Conversation,
  StartChatMessage,
  PostCustomerMessage,
  MessageReact,
} from "../types/chatTypes";
import { PaginatedResponse } from "../types/general";

export const ChatApi = api.injectEndpoints({
  endpoints: (build) => ({
    getConversations: build.query<PaginatedResponse<Conversation>, void>({
      query: () => ({
        url: `/chat/`,
      }),
    }),

    // this endpoint initialized from customers side only until now
    initConversation: build.mutation<StartChatMessage, void>({
      query: () => ({
        url: `/chat/`,
        method: "POST",
      }),
    }),

    sendMessage: build.mutation<PostCustomerMessage, void>({
      query: (body) => ({
        url: `/chat/send_message/`,
        method: "POST",
        body,
      }),
    }),

    getConversationMessages: build.query<
      PaginatedResponse<ChatMessage>,
      number
    >({
      query: (id) => ({
        url: `/chat/${id}/chat_messages/?page_size=200`,
      }),

      forceRefetch: () => true,
    }),
    getReacts: build.query<MessageReact[], number>({
      query: (messageID) => ({
        url: "/message-react/",
        params: { message: messageID },
      }),
    }),
    toggleReact: build.mutation<void, { react: string; message: number }>({
      query: (body) => ({
        url: "/message-react/",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useLazyGetConversationsQuery,
  useToggleReactMutation,
  useLazyGetReactsQuery,
  useGetConversationsQuery,
  useInitConversationMutation,
  useSendMessageMutation,
  useGetConversationMessagesQuery,
  useLazyGetConversationMessagesQuery,
} = ChatApi;
