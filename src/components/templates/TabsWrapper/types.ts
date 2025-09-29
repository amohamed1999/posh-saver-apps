import { ComponentType, ReactNode } from "react";
import { ViewStyle } from "react-native";

export interface TabScreenType {
  key: string;
  title: string;
  Screen: ComponentType<unknown>;
}

export interface TabsWrapperProps {
  containerStyle?: ViewStyle;
  tabs: TabScreenType[];
}
