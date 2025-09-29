import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  dotsContainer: {
    height: 5,
    gap: Spacing.x1,
  },
  paginationDot: {
    backgroundColor: Colors.White,
    width: moderateScale(10),
    height: moderateScale(6),
    borderRadius: moderateScale(10),
  },
  activePaginationDot: {
    backgroundColor: Colors.LightGold2,
    width: moderateScale(20),
    height: moderateScale(6),
    borderRadius: moderateScale(10),
  },
});

export default styles;
