import Colors from "@/constants/Colors";
import Metrics, { horizontalScale, verticalScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  onBoardingSliderContainer: {
    alignItems: "center",
    minHeight: verticalScale(339),
  },
  flatListItem: {
    marginTop: Spacing.x3,
    alignItems: "center",
    justifyContent: "center",
    width: Metrics.screenWidth - (7 / 100) * Metrics.screenWidth,
  },
  flatListItemImage: {
    width: horizontalScale(280),
    height: verticalScale(147),
    borderRadius: 10,
  },
  flatListItemDescription: {
    marginTop: Spacing.x6,
    maxWidth: horizontalScale(278),
    fontSize: 12,
    lineHeight: 19,
  },
  dotsContainer: {
    height: 5,
    marginTop: Spacing.x6,
    marginBottom: Spacing.x5,
    gap: 10,
  },
  paginationDot: {
    backgroundColor: Colors.LightGray,
    width: 5,
    height: 5,
    borderRadius: 2.5,
    marginHorizontal: 2.5,
  },
  activePaginationDot: {
    backgroundColor: Colors.Gold,
    width: 13,
    height: 5,
    borderRadius: 2.5,
    marginHorizontal: 2.5,
  },
  title1: {
    marginBottom: Spacing.x5,
  },
});

export default styles;
