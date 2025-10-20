import { KeyboardAvoidingView, Platform, View, ViewStyle } from "react-native";
import GlobalStyles from "@/constants/GlobalStyles";
import Metrics from "@/constants/Metrics";
import { ScreenWrapperProps } from "./types";
import styles from "./styles";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ScreenWrapper({
  children,
  hasVerticalSpaceBetween,
  customContainerStyle,
  customStyle,
  hasNoHorizontalSpacing = false,
  hasNoKeyboardVerticalOffset = false,
  customOffset = 0,
}: ScreenWrapperProps) {
  const extraStyle: ViewStyle = {
    justifyContent: hasVerticalSpaceBetween ? "space-between" : "flex-start",
  };

  const allContainerStyle = [
    styles.innerConatiner,
    hasNoHorizontalSpacing && styles.paddingHorizontal0,
    extraStyle,
    customStyle,
  ];

  const MainContentMarkup = <View style={allContainerStyle}>{children}</View>;

  return (
    <SafeAreaView style={[styles.conatiner, customContainerStyle]} edges={[]}>
      {Platform.OS === "ios" ? (
        <KeyboardAvoidingView
          style={GlobalStyles.fullSize}
          behavior="padding"
          keyboardVerticalOffset={
            !hasNoKeyboardVerticalOffset
              ? Metrics.headerHeight + customOffset
              : 0
          }
        >
          {MainContentMarkup}
        </KeyboardAvoidingView>
      ) : (
        MainContentMarkup
      )}
    </SafeAreaView>
  );
}
