import { StyleSheet } from "react-native";
import Spacing from "@/constants/Spacing";
import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";

const styles = StyleSheet.create({
  container: {
    position: "relative",
    justifyContent: "center",
  },
  logoContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  loginContainer: {
    marginTop: Spacing.x9,
    gap: moderateScale(24),
  },
  beMember: {
    marginTop: Spacing.x4,
    textDecorationLine: "underline",
  },
  inputContainer: {
    marginTop: Spacing.x5,
    backgroundColor: "transparent",
    borderColor: Colors.otpBorderColor,
    borderRadius: moderateScale(28),
    borderWidth: 1,
    paddingHorizontal: moderateScale(21),
  },
  inputColor: {
    color: Colors.White,
  },
  pageTitle: {
    fontWeight: 500,
  },
  continue: {
    justifyContent: "center",
    alignItems: "center",
  },
});

export default styles;
