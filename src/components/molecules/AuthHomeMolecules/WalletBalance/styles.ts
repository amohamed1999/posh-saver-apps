import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  walletContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.x2,
  },
  currencyToggleBtn: {
    flexDirection: "row",
    backgroundColor: Colors.Gold,
    paddingHorizontal: Spacing.x5,
    paddingVertical: Spacing.x2,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.x2,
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
    borderColor: Colors.Gold,
    borderRadius: moderateScale(100),
  },
  slectedCurrency: {
    color: Colors.DarkBlue,
    backgroundColor: Colors.Gold,
  },
});

export default styles;
