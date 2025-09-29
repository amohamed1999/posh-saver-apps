import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type ChatQueueStatusType = "idle" | "inqueue" | "fulfilled";

interface IAppState {
  isLoading: boolean;
  deviceId: string | null;
  currency: string;
  membershipId: number | null;
  notificationIndactor: {
    quotation: boolean;
    confirmation: boolean;
    chat: boolean;
    offer: boolean;
  };
  isNetworkConnect: boolean;
  isPrevPageChat: boolean;
  chatQueueStatus: ChatQueueStatusType;
}

const initialState: IAppState = {
  isLoading: false,
  deviceId: null,
  currency: "GBP",
  membershipId: null,
  notificationIndactor: {
    quotation: false,
    confirmation: false,
    chat: false,
    offer: false,
  },
  isNetworkConnect: true,
  isPrevPageChat: false,
  chatQueueStatus: "idle",
};

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    showLoader: (state) => ({
      ...state,
      isLoading: true,
    }),
    hideLoader: (state) => ({
      ...state,
      isLoading: false,
    }),
    setDeviceId: (state, action: PayloadAction<string>) => ({
      ...state,
      deviceId: action.payload,
    }),
    setCurrency: (state, action: PayloadAction<string>) => ({
      ...state,
      currency: action.payload,
    }),
    setMembershipId: (state, action: PayloadAction<number>) => ({
      ...state,
      membershipId: action.payload,
    }),
    setNotificationIndactor: (
      state,
      action: PayloadAction<
        Partial<
          Record<"quotation" | "confirmation" | "chat" | "offer", boolean>
        >
      >
    ) => ({
      ...state,
      notificationIndactor: {
        ...state.notificationIndactor,
        ...action.payload,
      },
    }),
    isNetworkConnect: (state, action: PayloadAction<boolean>) => ({
      ...state,
      isNetworkConnect: action.payload,
    }),
    setIsPrevPageChat: (state, action: PayloadAction<boolean>) => ({
      ...state,
      isPrevPageChat: action.payload,
    }),
    setChatQueueStatus: (
      state,
      action: PayloadAction<ChatQueueStatusType>
    ) => ({
      ...state,
      chatQueueStatus: action.payload,
    }),
  },
});

// Action creators are generated for each case reducer function
export const {
  showLoader,
  hideLoader,
  setDeviceId,
  setCurrency,
  setMembershipId,
  setNotificationIndactor,
  isNetworkConnect,
  setIsPrevPageChat,
  setChatQueueStatus,
} = appSlice.actions;

export default appSlice.reducer;
