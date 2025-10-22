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
  walletcontentRow: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    gap:moderateScale(16)
  },
  currencyToggleBtn: {
    flexDirection: "row",
    backgroundColor: Colors.Neutral200,
    paddingHorizontal: Spacing.x2,
    paddingVertical: Spacing.x1,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.x8,
    borderRadius: moderateScale(100),
    borderColor:Colors.Neutral300,
    borderWidth:1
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
