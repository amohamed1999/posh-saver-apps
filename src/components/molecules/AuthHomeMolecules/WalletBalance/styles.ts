import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  walletContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.x8,
    paddingTop: moderateScale(24),
  },
  walletcontent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },
  currencyToggleBtn: {
    flexDirection: "row",
    backgroundColor: Colors.Neutral100,
    paddingHorizontal: Spacing.x8,
    paddingVertical: Spacing.x4,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.x8,
    borderRadius: moderateScale(100),
  },

  arrow: {
    transform: [{ rotate: "-90deg" }],
  },

  bottomSheetItemsContainer: {
    paddingHorizontal: Spacing.x5,
    paddingVertical: Spacing.x3,
    gap: Spacing.x3,
    alignItems: "center",
  },
  currencyItemBtn: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.x2,
    paddingHorizontal: Spacing.x5,
    gap: Spacing.x2,
    borderWidth: 1,
    borderColor: Colors.Neutral300,
    borderRadius: moderateScale(100),
    backgroundColor: Colors.Neutral300,
  },
  slectedCurrency: {
    color: Colors.Neutral0,
    backgroundColor: Colors.Primary300,
  },
});

export default styles;
