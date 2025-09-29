import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  skipBtn: {
    paddingLeft: Spacing.x8,
    paddingBottom: Spacing.x8,
    position: "absolute",
    right: Spacing.x4,
    top: Spacing.x5,
    textDecorationLine: "underline",
  },
});

export default styles;
