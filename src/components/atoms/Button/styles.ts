import { StyleSheet } from "react-native";
import GlobalStyles from "@/constants/GlobalStyles";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    borderRadius: moderateScale(16),
    flexDirection: "row",
    justifyContent: "center",
    paddingHorizontal: Spacing.x4,
  },
  prefixSpacing: {
    marginEnd: Spacing.x2,
  },
  smallSpaceEnd: { marginEnd: Spacing.x1 },
  suffixSpacing: {
    marginStart: Spacing.x2,
  },
  text: {
    textAlign: "center",
    ...GlobalStyles.font400,
  },
});

export default styles;
