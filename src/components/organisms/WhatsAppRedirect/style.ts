import Colors from "@/constants/Colors";
import { StyleSheet } from "react-native";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: Spacing.x4,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: moderateScale(64),
  },
  btn: {
    backgroundColor: Colors.Gold,
    borderRadius: moderateScale(30),
    width: moderateScale(200),
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(4),
    height: moderateScale(60),
  },
  btnText: {
    color: Colors.BrandBlue,
    fontSize: moderateScale(20),
    fontWeight: 400,
    lineHeight: 28,
  },
});

export default styles;
