import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  profileTabContainer: {
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  membershipContainer: {
    paddingInlineStart: moderateScale(47),
    paddingInlineEnd: moderateScale(12),
    paddingVertical: moderateScale(5),
    borderRadius: moderateScale(50),
    position: "absolute",
    left: 0,
  },
  circleContainer: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: Colors.White,
    alignItems: "center",
    justifyContent: "center",
  },
  innerCircle: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(19),
    backgroundColor: Colors.Dark,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default styles;
