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
  },
  membershipsList: {
    gap: moderateScale(16),
  },
  flatListItem: {
    position: "relative",
  },
  membershipImage: {
    width: moderateScale(54),
    height: moderateScale(34),
    marginRight: Spacing.x3,
  },

  goldenText: {
    letterSpacing: 0.02,
  },
  membershipCard: {
    width: horizontalScale(343),
    minHeight: verticalScale(216),
    backgroundColor: Colors.BrandBlue,
    borderRadius: moderateScale(18),
    gap: moderateScale(10),
    paddingVertical: moderateScale(10),
    paddingHorizontal: moderateScale(12),
  },
  cardType: {
    display: "flex",
    flexDirection: "row",
  },
  cardHeader: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },

  BenefitView: {
    display: "flex",
    flexDirection: "row",
    gap: moderateScale(8),
  },
  BenefitsView: {
    gap: moderateScale(10),
  },
  Check: {
    width: horizontalScale(20),
    height: verticalScale(20),
  },
  BenifitTxt: {
    flex: 1,
    flexWrap: "wrap",
  },
  lernMore: {
    justifyContent: "center",
    alignItems: "center",
  },
  pageTitle: {
    gap: 8,
    marginVertical: Spacing.x3,
  },
});

export default styles;
