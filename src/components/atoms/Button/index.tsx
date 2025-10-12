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

export default function Button({
  title,
  i18nKey,
  onPress,
  color = "Dark",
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
    backgroundColor: disabled ? Colors.Brown : backgroundColor,
    borderColor,
    borderWidth: borderColor ? 1 : 0,
    height: btnHeight,
    flex: isFullWidth ? 1 : undefined,
    borderRadius: 28,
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
              name={IconName}
              size={moderateScale(iconSize)}
              color={Colors[color]}
            />
          )}

          {hasTitle && (
            <Text
              style={[styles.text, textCustomStyle]}
              i18nKey={i18nKey}
              fontFamily={fontFamily}
              fontSize={fontSize}
              color={color}
              lineHeight={lineHeight}
            >
              {title}
            </Text>
          )}

          {suffix && <View style={styles.suffixSpacing}>{suffix}</View>}
        </View>
      ) : (
        <ActivityIndicator color={Colors[color]} size={moderateScale(24)} />
      )}
    </TouchableOpacity>
  );
}
