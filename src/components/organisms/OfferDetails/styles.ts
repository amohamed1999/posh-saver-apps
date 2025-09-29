import Colors from "@/constants/Colors";
import { moderateScale, verticalScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  htmlContainer: {
    color: Colors.White,
    fontSize: moderateScale(22),
  },
  img: { width: "100%", height: verticalScale(400) },
  title: {
    marginTop: Spacing.x8,
  },
});

export default styles;
