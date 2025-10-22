import Colors from "@/constants/Colors";
import { verticalScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  screenWrapper: {
    padding: Spacing.x4,
    gap: Spacing.x4,
  },
  currenciesTabsContainer: {
    paddingTop: verticalScale(22),
  },
  cardContainer: {
    display: "flex",
    gap: Spacing.x4,
    marginBottom: Spacing.x8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 400,
    lineHeight: 26,
    color: Colors.Gold,
  },
  headerStyle: {
    paddingHorizontal: Spacing.x4,
  },
});

export default styles;
