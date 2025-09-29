import { TranslationKeyEnum } from "@/types/TranslationKeyEnum";
import { ViewStyle } from "react-native";

export interface SectionTitleProps {
  customContainerStyle?: ViewStyle;
  i18nKey: TranslationKeyEnum;
  isWithoutGeneralPadding?: boolean;
}
