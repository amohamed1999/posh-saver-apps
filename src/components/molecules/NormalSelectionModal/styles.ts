import { StyleSheet } from "react-native";
import Colors from "@/constants/Colors";
import GlobalStyles from "@/constants/GlobalStyles";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";

const styles = StyleSheet.create({
  modalContainer: {
    backgroundColor: Colors.White,
    borderRadius: moderateScale(30),
    padding: Spacing.x8,
  },
  pressSpace: {
    justifyContent: "center",
    paddingVertical: Spacing.x5,
  },
  text: {
    color: Colors.Dark,
    ...GlobalStyles.font500,
    marginStart: Spacing.x2,
    textAlign: "center",
  },
});

export default styles;
