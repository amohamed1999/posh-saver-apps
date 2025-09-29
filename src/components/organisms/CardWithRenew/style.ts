import Colors from "@/constants/Colors";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";
import { moderateScale, verticalScale } from "@/constants/Metrics";

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
  },

  cardView: {
    width: "100%",
    transform: [{ scale: 0.28 }],
    height: moderateScale(60),
    transformOrigin: "top left", // not supported in RN but visually aim for it
    overflow: "visible",
  },
  MainTitle: {
    fontWeight: 400,
    color: Colors.Gold,
  },
  cardTitle: {
    marginHorizontal: Spacing.x2,
  },
  cardimg: {
    width: moderateScale(84),
    height: moderateScale(53),
  },
  cardInfoContainer: {
    display: "flex",
    flexDirection: "row",
    backgroundColor: Colors.BrandBlue,
    borderRadius: moderateScale(18),
    marginBottom: Spacing.x4,
    paddingVertical: moderateScale(10),
    paddingHorizontal: moderateScale(10),
  },
  cardDetailsContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginLeft: Spacing.x2,
    width: "70%",
    position: "absolute",
    left: moderateScale(100),
    paddingVertical: moderateScale(10),
  },
  renewBtn: {
    backgroundColor: Colors.Gold,
    borderRadius: moderateScale(28),
    marginTop: verticalScale(10),
    width: moderateScale(100),
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(4),
    height: moderateScale(35),
  },
  renewBtnText: {
    color: Colors.BrandBlue,
    fontSize: 12,
    fontWeight: 400,
    lineHeight: 18,
  },
});

export default styles;
