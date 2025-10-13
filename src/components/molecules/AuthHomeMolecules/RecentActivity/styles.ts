import Metrics from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    gap: Spacing.x4,
    marginTop: Spacing.x6,
    paddingHorizontal: Metrics.generalSpacingValue,
  },
  RecentInvoices: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flex: 1,
  },
  see: {
    textDecorationLine: "underline",
  },
});

export default styles;
