import { horizontalScale, verticalScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  customHeaderContainer: {
    height: verticalScale(38),
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoContainer: {
    marginLeft: "2%",
    paddingHorizontal: "2%",
  },
  logo: {
    width: horizontalScale(96),
    height: verticalScale(38),
    resizeMode: "contain",
  },
  backButtonContainer: {
    transform: [{ rotate: "180deg" }],
    padding: Spacing.x1,
    marginHorizontal: Spacing.x3,
  },
  nameContainer: {
    display: "flex",
    marginLeft: "2%",
  },
  userName: {
    fontWeight: "400",
    letterSpacing: 0.5,
  },
  welcomeText: {
    fontWeight: "500",
    letterSpacing: 0.5,
  },
  burgerBtn: {
    paddingHorizontal: Spacing.x3,
  },
});

export default styles;
