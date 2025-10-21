import { I18nManager, Text as DefaultText, TextStyle } from "react-native";
import useAutoCompleteTranslation from "@/hooks/useAutoCompleteTranslation";
import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";
import { TextProps } from "./types";

export default function Text({
  children,
  i18nKey,
  style,
  fontSize = 14,
  fontFamily = "font400",
  fontWeight = 400,
  color = "Dark200",
  lineHeight,
  ...otherProps
}: TextProps): JSX.Element {
  const { t } = useAutoCompleteTranslation();

  const textStyle: TextStyle = {
    color: Colors[color],
    fontSize: moderateScale(fontSize),
    fontFamily,
    fontWeight,
    lineHeight: moderateScale(lineHeight ?? fontSize + 2),
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  };

  return (
    <DefaultText {...otherProps} style={[textStyle, style]}>
      {i18nKey ? t(i18nKey) : children}
    </DefaultText>
  );
}
