import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: Spacing.x4,
  },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.x2,
    backgroundColor: Colors.Gold,
    flex: 1,
    minHeight: moderateScale(56),
    justifyContent: "center",
    borderRadius: moderateScale(100),
  },
});

export default styles;
