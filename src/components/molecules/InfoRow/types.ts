import Colors from "@/constants/Colors";
import FontFamily from "@/constants/FontFamily";
import { TranslationKeyEnum } from "@/types/TranslationKeyEnum";
import { ViewStyle } from "react-native";

export interface InfoRowProps {
  containerStyle?: ViewStyle;
  label: TranslationKeyEnum | string;
  labelSize?: number;
  labelColor?: keyof typeof Colors;
  labelFontType?: keyof typeof FontFamily;
  value: TranslationKeyEnum | string;
  valueSize?: number;
  valueColor?: keyof typeof Colors;
  valueFontType?: keyof typeof FontFamily;
}
