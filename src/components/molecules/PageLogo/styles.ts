import { horizontalScale, verticalScale } from "@/constants/Metrics";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  logoContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: horizontalScale(187),
    height: verticalScale(74),
    resizeMode: "contain",
  },
});

export default styles;
