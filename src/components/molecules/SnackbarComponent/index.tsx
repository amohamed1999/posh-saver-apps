import { I18nManager, StyleSheet } from "react-native";
import Toast, {
  ErrorToast,
  SuccessToast,
  BaseToastProps,
} from "react-native-toast-message";
import Colors from "@/constants/Colors";
import GlobalStyles from "@/constants/GlobalStyles";
import { moderateScale, verticalScale } from "@/constants/Metrics";

const styles = StyleSheet.create({
  errorTextColor: {
    color: Colors.Red,
  },
  errorToast: {
    borderStartColor: Colors.WhiteRed,
    height: verticalScale(80),
  },
  msgStyle: {
    ...GlobalStyles.font500,
    color: Colors.DarkGray,
    fontSize: moderateScale(14),
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },
  successTextColor: {
    color: Colors.Green,
  },
  successToast: {
    borderStartColor: Colors.Green,
    height: "100%",
    paddingVertical: moderateScale(15),
  },
  titleStyle: {
    fontSize: moderateScale(16),
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },
});

function SuccessCustomToast(props: BaseToastProps) {
  return (
    <SuccessToast
      {...props}
      style={styles.successToast}
      text1Style={[styles.titleStyle, styles.successTextColor]}
      text2Style={styles.msgStyle}
      text2NumberOfLines={10}
    />
  );
}

function ErrorCustomToast(props: BaseToastProps) {
  return (
    <ErrorToast
      {...props}
      style={styles.errorToast}
      text1Style={[styles.titleStyle, styles.errorTextColor]}
      text2Style={styles.msgStyle}
      text2NumberOfLines={10}
    />
  );
}

export default function SnackbarComponent() {
  const toastConfig = {
    success: SuccessCustomToast,
    error: ErrorCustomToast,
  };

  return <Toast config={toastConfig} />;
}
