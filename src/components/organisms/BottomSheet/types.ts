import { ReactNode } from "react";
import { StyleProp, ViewStyle } from "react-native";

export interface BottomSheetProps {
  isVisible: boolean;
  setVisible: (state: boolean) => void;
  children: ReactNode;
  draggable?: boolean;
  isCloseButtonHidden?: boolean;
  customSheetContentStyle?: StyleProp<ViewStyle>;
}
