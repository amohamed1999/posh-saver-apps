import { ViewStyle } from "react-native";
import { iconsList } from "./list";
import Colors from "@/constants/Colors";

export interface IconComponentProps {
  name: keyof typeof iconsList;
  size: number;
  color?: keyof typeof Colors;
  direction?: "inherit" | "ltr" | "rtl";
  rotate?: number;
  style?: ViewStyle;
  onPress?: () => void;
}

export type IconProps = Partial<
  Omit<IconComponentProps, "color"> & { color?: string }
>;
