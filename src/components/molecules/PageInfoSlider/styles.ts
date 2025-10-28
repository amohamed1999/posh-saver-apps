import Colors from "@/constants/Colors";
import Metrics, {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  onBoardingSliderContainer: {
    flex: 1,
    alignItems: "center",
    minHeight: verticalScale(339),
    marginBottom: Spacing.x4,
  },
  flatListItem: {
    marginTop: Spacing.x3,
    alignItems: "center",
    width: Metrics.screenWidth - (7 / 100) * Metrics.screenWidth,
    marginBottom: Spacing.x3,
  },
  flatListItemImage: {
    width: moderateScale(343),
    height: moderateScale(380),
    borderRadius: 10,
  },
  flatListItemDescription: {
    marginTop: Spacing.x6,
    maxWidth: horizontalScale(343),
  },
  dotsContainer: {
    height: 5,
    marginTop: Spacing.x6,
    marginBottom: Spacing.x5,
    gap: 10,
  },
  paginationDot: {
    backgroundColor: Colors.Gold,
    width: 5,
    height: 5,
    borderRadius: 2.5,
    marginHorizontal: 2.5,
  },
  activePaginationDot: {
    backgroundColor: Colors.LightGray,
    width: 13,
    height: 5,
    borderRadius: 2.5,
    marginHorizontal: 2.5,
  },
  nextBtn: {
    width: "100%",
  },
  spaceBottom: {
    marginBottom: Spacing.x4,
  },
});

export default styles;
