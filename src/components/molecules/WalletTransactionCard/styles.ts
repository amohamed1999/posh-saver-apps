import { StyleSheet } from "react-native";
import Spacing from "@/constants/Spacing";
import Colors from "@/constants/Colors";

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Colors.BrandBlue,
    padding: Spacing.x2 + Spacing.x1 / 2,
    borderRadius: 10,
    gap: Spacing.x2,
  },
});

export default styles;
