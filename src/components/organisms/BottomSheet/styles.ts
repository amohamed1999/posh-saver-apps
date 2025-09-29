import { StyleSheet } from "react-native";
import Spacing from "@/constants/Spacing";
import Colors from "@/constants/Colors";

const styles = StyleSheet.create({
  indicator: { marginTop: Spacing.x2, backgroundColor: Colors.DarkBlue },
  sheetContainer: {
    justifyContent: "flex-end",
    padding: Spacing.x2,
    paddingHorizontal: Spacing.x5,
    backgroundColor: Colors.DarkBlue,
  },
  sheetContent: {
    backgroundColor: Colors.DarkBlue,
  },
  spacing: {
    paddingStart: Spacing.x5,
    paddingTop: Spacing.x5,
  },
});

export default styles;
