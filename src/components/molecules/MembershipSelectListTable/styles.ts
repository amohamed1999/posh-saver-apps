import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  membershipImage: {
    width: moderateScale(343),
    height: moderateScale(214),
    borderRadius: Spacing.x3,
  },

  generalBenefitsList: { gap: moderateScale(16) },
  generalBenefitsItemContainer: {
    display: "flex",
    borderWidth: Spacing.x1,
    borderRadius: Spacing.x5,
    borderColor: Colors.BrandBlue,
    backgroundColor: Colors.BrandBlue,
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(10),
    gap: moderateScale(10),
  },
  benefitNameContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  goldenText: {
    marginVertical: Spacing.x3,
  },
  conditionRow: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  BenefitsView: {
    gap: moderateScale(10),
  },
  receipt: {
    width: moderateScale(20),
    height: moderateScale(20),
    marginRight: Spacing.x3,
  },
  subscribeBtn: {
    borderRadius: Spacing.x7,
  },
});

export default styles;
