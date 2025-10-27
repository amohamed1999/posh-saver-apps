import Colors from "@/constants/Colors";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  linkView: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    alignItems: "center",
  },
  link: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: moderateScale(16),
  },
  linkTxt: {
    color: Colors.Dark100,
    fontSize: 18,
    fontWeight: "400",
    lineHeight: 26,
    fontFamily: "playfair600",
  },
  flatListItem: {
    position: "relative",
    marginEnd: Spacing.x5,
  },
  membershipImage: {
    width: horizontalScale(112),
    height: verticalScale(70),
    borderRadius: Spacing.x3,
  },
  sliderImage: {
    width: horizontalScale(235),
    height: verticalScale(175),
    borderRadius: Spacing.x3,
  },
  sliderTitle: {
    position: "absolute",
    bottom: verticalScale(20),
    start: 16,
    fontWeight: "400",
    color:Colors.Neutral100,
  },
  membershipView: {
    width: moderateScale(144),
    height: moderateScale(161),
    borderRadius: moderateScale(18),
    padding: moderateScale(16),
    gap: moderateScale(10),
    overflow: "hidden",
    backgroundColor: Colors.BrandBlue,
    marginEnd: moderateScale(16),
    alignItems:"center",
    justifyContent:"center"
  },
  membershipTxtView: {
    justifyContent: "center",
    alignItems: "center",
    gap: moderateScale(16),
  },
});

export default styles;
