import Colors from "@/constants/Colors";
import { horizontalScale, moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    gap: Spacing.x4,
  },
  balanceContainer: {
    alignItems: "center",
    marginTop: Spacing.x12,
    gap: Spacing.x1,
  },
  tabContainer: {
    alignItems: "center",
    flexDirection: "row",
    backgroundColor: Colors.Neutral100,
    borderRadius: Spacing.x7,
    padding: Spacing.x1,
  },

  btnCustomStyle: {
    width: "100%",
    borderRadius: Spacing.x7,
    paddingVertical: moderateScale(6.5),
  },

  activeBtnCustomStyle: {
    backgroundColor: Colors.Gold,
  },

  tableContainer: {
    backgroundColor: Colors.BrandBlue,
    borderRadius: Spacing.x3,
    borderWidth: 1,
    borderColor: Colors.Neutralborder,
  },
  circle: {
    width: horizontalScale(8),
    height: horizontalScale(8),
    borderRadius: 8 / 2,
  },
  redCircle: {
    backgroundColor: Colors.Danger700,
  },
  greenCircle: {
    backgroundColor: Colors.Success900,
  },
  circleSpace: {
    gap: Spacing.x1,
  },
  fullSize: {
    flex: 1,
  },
  innerSpace: {
    padding: Spacing.x3,
  },
  bottomBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.Neutralborder,
  },
  leftBorder: {
    borderLeftColor: Colors.Neutralborder,
    borderLeftWidth: 1,
  },
  transactionTableContainer: {
    width: "150%",
  },
});

export default styles;
