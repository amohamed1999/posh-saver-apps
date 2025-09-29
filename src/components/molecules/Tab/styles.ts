import { StyleSheet } from "react-native";
import Colors from "@/constants/Colors";
import Spacing from "@/constants/Spacing";

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: Spacing.x2,
    paddingVertical: Spacing.x1,
  },
  text: {
    color: Colors.Dark,
  },
});

export default styles;
