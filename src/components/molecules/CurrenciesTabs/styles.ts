import Colors from "@/constants/Colors";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  currenciesContainer: {
    marginBottom: Spacing.x4,
  },
  btnsContainer: {
    borderRadius: moderateScale(28),
    backgroundColor: Colors.BrandBlue,
  },
  btnsContentContainer: {
    height: verticalScale(44),
    borderRadius: moderateScale(28),
    gap: Spacing.x2,
  },
  currencyButton: {
    width: horizontalScale(113.36),
    borderRadius: moderateScale(28),
  },
});

export default styles;
