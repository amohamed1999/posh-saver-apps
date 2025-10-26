import {
  ActivityIndicator,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

import GlobalStyles from "@/constants/GlobalStyles";
import Colors from "@/constants/Colors";
import Text from "@/components/atoms/Text";
import Icon from "@/components/atoms/Icon";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import styles from "./styles";
import { ButtonProps } from "./types";
import { iconsList } from "../Icon/list";

export default function Button({
  title,
  i18nKey,
  onPress,
  color = "White",
  backgroundColor = Colors.Primary300,
  borderColor = Colors.Primary300,
  disabled = false,
  btnHeight = Spacing.x11,
  buttonCustomStyle,
  textCustomStyle,
  fontFamily,
  fontSize = 16,
  iconSize = 18,
  prefix,
  IconName,
  isLoading,
  suffix,
  isFullWidth = false,
  lineHeight,
}: ButtonProps) {
  const customStyle: ViewStyle = {
    borderColor,
    borderWidth: disabled ? 0 : borderColor ? 1 : 0,
    backgroundColor: disabled ? Colors.Neutral500 : backgroundColor,
    height: btnHeight,
    flex: isFullWidth ? 1 : undefined,
    borderRadius: 8,
    ...buttonCustomStyle,
  };

  const hasTitle = !!title || !!i18nKey;

  return (
    <TouchableOpacity
      style={[styles.button, customStyle]}
      disabled={disabled || isLoading}
      activeOpacity={disabled ? 1 : 0.2}
      onPress={onPress}
    >
      {!isLoading ? (
        <View style={GlobalStyles.row}>
          {prefix && <View style={styles.prefixSpacing}>{prefix}</View>}

          {!!IconName && (
            <Icon
              name={IconName as keyof typeof iconsList}
              size={moderateScale(iconSize)}
              color={Colors[color] as keyof typeof Colors}
            />
          )}

          {hasTitle && (
            <Text
              style={[styles.text, textCustomStyle]}
              i18nKey={i18nKey}
              fontFamily={fontFamily}
              fontSize={fontSize}
              color={disabled ? "Dark300" : color}
              lineHeight={lineHeight}
            >
              {title}
            </Text>
          )}

          {suffix && <View style={styles.suffixSpacing}>{suffix}</View>}
        </View>
      ) : (
        <ActivityIndicator
          color={Colors[color] as string}
          size={moderateScale(24)}
        />
      )}
    </TouchableOpacity>
  );
}
