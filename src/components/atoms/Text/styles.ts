import { I18nManager, StyleSheet } from "react-native";
import Colors from "@/constants/Colors";
import GlobalStyles from "@/constants/GlobalStyles";

const styles = StyleSheet.create({
  text: {
    color: Colors.dark,
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
    ...GlobalStyles.font500,
  },
});

export default styles;
