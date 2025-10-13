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
    backgroundColor: Colors.Primary300,
    flex: 1,
    minHeight: moderateScale(56),
    justifyContent: "center",
    borderRadius: moderateScale(8),
    marginTop: moderateScale(24),
  },
  upload: {
    color: Colors.Neutral0,
  },
});

export default styles;
