import { GestureResponderEvent, TextStyle, ViewStyle } from "react-native";
import { TranslationKeyEnum } from "@/types/TranslationKeyEnum";
import Colors from "@/constants/Colors";
import FontFamily from "@/constants/FontFamily";

export interface ButtonProps {
  title?: string;
  i18nKey?: TranslationKeyEnum;
  onPress: (event: GestureResponderEvent) => void;
  color?: keyof typeof Colors;
  backgroundColor?: string;
  borderColor?: string;
  disabled?: boolean;
  btnHeight?: number | null;
  btnWidth?: number | string;
  buttonCustomStyle?: ViewStyle;
  textCustomStyle?: TextStyle;
  fontFamily?: keyof typeof FontFamily;
  /**
   * as number only
   */
  fontSize?: number;
  /**
   * as number only
   */
  iconSize?: number;
  prefix?: JSX.Element;
  IconName?: string;
  isLoading?: boolean;
  suffix?: JSX.Element;
  isFullWidth?: boolean;
  lineHeight?: number;
}
