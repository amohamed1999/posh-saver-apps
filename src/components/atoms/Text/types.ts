import { ReactNode } from "react";
import { TextProps as DefaultTextProps, TextStyle } from "react-native";
import { TranslationKeyEnum } from "@/types/TranslationKeyEnum";
import FontFamily from "@/constants/FontFamily";
import Colors from "@/constants/Colors";

export interface TextProps extends DefaultTextProps {
  children?: ReactNode;
  i18nKey?: TranslationKeyEnum;
  /**
   * number only
   * @default 14
   */
  fontSize?: number;
  /**
   * number only
   * @default 14
   */
  lineHeight?: number;
  /**
   * @default "font400"
   */
  fontFamily?: keyof typeof FontFamily;
  fontWeight?: TextStyle["fontWeight"];
  /**
   * @default "dark"
   */
  color?: keyof typeof Colors;
}
