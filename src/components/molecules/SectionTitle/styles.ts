import Colors from "@/constants/Colors";
import GlobalStyles from "@/constants/GlobalStyles";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.x4,
    paddingVertical: Spacing.x4,
  },
  title: {
    color: Colors.White,
    ...GlobalStyles.font500,
  },
});

export default styles;
