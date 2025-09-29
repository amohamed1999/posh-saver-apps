import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    gap: Spacing.x2,
  },
  flatListItem: {
    position: "relative",
    width: moderateScale(343),
    height: moderateScale(147),
    justifyContent: "center",
  },
  activeFlatListItem: {
    height: moderateScale(145),
  },
  sliderImage: {
    width: "100%",
    height: moderateScale(130),
    borderRadius: moderateScale(28),
  },
  DarkOverlay: {
    position: "absolute",
    backgroundColor: "#07012380",
    width: "100%",
    height: moderateScale(130),
    borderRadius: moderateScale(28),
  },
  sliderTitleContainer: {
    position: "absolute",
    paddingHorizontal: Spacing.x4,
    flexDirection: "row",
    gap: Spacing.x2,
  },
  sliderTitle: {
    flex: 1,
  },
  separator: {
    width: Spacing.x2,
  },
  learnMoreBtn: {
    flexShrink: 1,
    paddingHorizontal: Spacing.x3,
    paddingVertical: Spacing.x2,
    backgroundColor: Colors.Gold,
    alignSelf: "flex-end",
    borderRadius: moderateScale(100),
  },
});

export default styles;
