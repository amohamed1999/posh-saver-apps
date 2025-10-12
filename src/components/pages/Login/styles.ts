import { StyleSheet } from "react-native";
import Spacing from "@/constants/Spacing";
import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";

const styles = StyleSheet.create({
  container: {
    position: "relative",
    paddingTop: Spacing.x14,
    backgroundColor: Colors.White,
  },
  loginBtn: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 0,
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
    borderColor: Colors.Neutral300,
    borderRadius: moderateScale(8),
    borderWidth: 1,
    paddingHorizontal: moderateScale(21),
  },
  inputColor: {
    color: Colors.Dark,
  },
  pageTitle: {
    fontWeight: 500,
  },
  continue: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: Spacing.x2,
  },
});

export default styles;
