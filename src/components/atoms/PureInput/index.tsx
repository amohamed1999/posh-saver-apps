import { useState } from "react";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import { TextInput, View, TouchableOpacity } from "react-native";

import GlobalStyles from "@/constants/GlobalStyles";
import Colors from "@/constants/Colors";
import Icon from "@/components/atoms/Icon";
import Text from "@/components/atoms/Text";
import i18n from "@/i18n";
import { moderateScale } from "@/constants/Metrics";
import styles from "./styles";
import { InputFieldProps } from "./types";

export default function PureInput({
  error,
  editable = true,
  customContainerStyle,
  prefix = (
    <Ionicons name="search" color={Colors.White} size={moderateScale(24)} />
  ),
  suffix = <Icon name="filter" color={Colors.White} size={moderateScale(24)} />,
  placeholder = i18n.t("DEFAULT_PLACEHOLDER"),
  textContentType,
  placeholderTextColor = `${Colors.White}8A`,
  customInputColorWhenDisabled = Colors.Dark,
  isTextAreaInput = false,
  customInputStyle,
  hintText,
  labelText,
  isPlaceholderDotsHidden = false,
  ...otherProps
}: InputFieldProps) {
  const [showPassword, setShowPassword] = useState(false);

  const hasErrors = Boolean(error);

  const ErrorSectionMarkup = (
    <View>
      {hasErrors && (
        <Text fontSize={12} style={styles.errorText}>
          {error}
        </Text>
      )}
      {hintText && !hasErrors && (
        <View style={GlobalStyles.row}>
          <FontAwesome
            name="exclamation"
            size={moderateScale(14)}
            color={Colors.DarkGray}
            style={styles.spaceAround}
          />
          <Text fontSize={14} style={styles.hintText}>
            {hintText}
          </Text>
        </View>
      )}
    </View>
  );

  const PasswordIconMarkup = textContentType === "password" && (
    <TouchableOpacity
      onPress={() => {
        setShowPassword(!showPassword);
      }}
    >
      <Ionicons
        name={showPassword ? "eye-outline" : "eye-off-outline"}
        size={moderateScale(24)}
        color={Colors.Gold}
      />
    </TouchableOpacity>
  );

  const pointerEventValue = editable === false ? "none" : "auto";

  const inputContainerStyles = [
    styles.inputContainer,
    customContainerStyle,

    hasErrors && styles.errorBorder,
    isTextAreaInput && styles.textAreaContainer,
  ];

  const inputStyles = [
    styles.input,
    customInputStyle && { ...customInputStyle },
    !editable && { color: customInputColorWhenDisabled }, // override color when disabled
    isTextAreaInput && styles.textAreaInput,
  ];

  const placeholderTextColorValue = placeholderTextColor || Colors.White;

  const LabelMarkup = !!labelText && (
    <View>
      <Text fontSize={14} style={styles.labelText}>
        {labelText}
      </Text>
    </View>
  );

  return (
    <View style={styles.spaceBottom}>
      {LabelMarkup}

      <View pointerEvents={pointerEventValue} style={inputContainerStyles}>
        {!!prefix && <View style={styles.spaceEnd10}>{prefix}</View>}

        <TextInput
          placeholder={`${placeholder}${isPlaceholderDotsHidden ? "" : "..."}`}
          secureTextEntry={textContentType === "password" && !showPassword}
          placeholderTextColor={placeholderTextColorValue}
          autoCorrect={false}
          autoCapitalize="none"
          multiline={Boolean(isTextAreaInput)}
          numberOfLines={isTextAreaInput ? 5 : 1}
          style={inputStyles}
          {...otherProps}
        />

        {textContentType === "password" ? PasswordIconMarkup : suffix}
      </View>

      {ErrorSectionMarkup}
    </View>
  );
}
