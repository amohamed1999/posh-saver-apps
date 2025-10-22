import { StyleSheet } from "react-native";
import Spacing from "@/constants/Spacing";
import Colors from "@/constants/Colors";

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Colors.Neutral0,
    padding:16,
    borderRadius: Spacing.x4,
    borderWidth: 1,
    borderColor: Colors.Neutral300,
    gap: 10,
  },
});

export default styles;
