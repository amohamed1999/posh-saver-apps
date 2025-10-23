import { StyleSheet } from "react-native";
import Spacing from "@/constants/Spacing";
import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Colors.Neutral0,
    padding: moderateScale(16),
    borderRadius: Spacing.x4,
    borderColor: Colors.Neutral300,
    borderWidth: 1,
    gap: Spacing.x2,
    marginBottom: moderateScale(8),
  },
  rowContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});

export default styles;
