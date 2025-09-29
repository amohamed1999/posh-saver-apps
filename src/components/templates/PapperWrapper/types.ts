import { ReactNode } from "react";
import { ViewStyle } from "react-native";

export interface PapperWrapperProps {
  children: ReactNode;
  style?: ViewStyle;
  borderRadius?: number;
  borderColor?: string;
  backgroundColor?: string;
  HSpacing?: number;
  VSpacing?: number;
  hasShadow?: boolean;
  gridColors?: string[];
}
