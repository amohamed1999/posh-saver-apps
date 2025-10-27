import Colors from "@/constants/Colors";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: moderateScale(16),
  },
  membershipsList: {
    gap: moderateScale(16),
  },
  membershipCard: {
    position: "relative",
    width: "100%",
    backgroundColor: Colors.Neutral0,
    borderRadius: moderateScale(16),
    gap: moderateScale(10),
    paddingVertical: moderateScale(10),
    paddingHorizontal: moderateScale(12),
    borderWidth: 1,
    borderColor: Colors.Neutral300,
    overflow: "hidden",
  },
  gradientLine: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: moderateScale(40),
  },
  gradientLineInner: {
    flex: 1,
    marginTop: moderateScale(10),
    backgroundColor: Colors.Neutral0,
    borderTopLeftRadius: moderateScale(10),
    borderTopRightRadius: moderateScale(10),
  },
  cardType: {
    flexDirection: "row",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  goldenText: {
    letterSpacing: 0.02,
  },
  BenefitView: {
    flexDirection: "row",
    gap: moderateScale(8),
    alignItems: "flex-start",
  },
  BenefitsView: {
    gap: moderateScale(10),
  },
  BenifitTxt: {
    flex: 1,
    flexWrap: "wrap",
  },
  learnMore: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.Secondary400,
    padding: Spacing.x2,
    borderRadius: Spacing.x2,
  },
  circle: {
    width: moderateScale(6),
    height: moderateScale(6),
    backgroundColor: Colors.Secondary300,
    borderRadius: "50%",
    marginTop: moderateScale(6),
  },
});

export default styles;
