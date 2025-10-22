import { StyleSheet } from "react-native";
import Spacing from "@/constants/Spacing";
import Colors from "@/constants/Colors";

const styles = StyleSheet.create({
  indicator: { marginTop: Spacing.x2, backgroundColor: Colors.Neutral300 },
  sheetContainer: {
    justifyContent: "flex-end",
    padding: Spacing.x2,
    paddingHorizontal: Spacing.x5,
    backgroundColor: Colors.Neutral300,
  },
  sheetContent: {
    backgroundColor: Colors.Neutral300,
  },
  spacing: {
    paddingStart: Spacing.x5,
    paddingTop: Spacing.x5,
  },
});

export default styles;
