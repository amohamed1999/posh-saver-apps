import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: Spacing.x4,
    marginTop: moderateScale(24),
  },
});

export default styles;
