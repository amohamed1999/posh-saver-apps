import { StyleSheet } from "react-native";
import Spacing from "@/constants/Spacing";
import Colors from "@/constants/Colors";

const styles = StyleSheet.create({
  container: {
    position: "relative",
    paddingTop: Spacing.x14,
    backgroundColor: Colors.White,
  },
  TextContainer: {
    marginTop: Spacing.x7,
    gap: 6,
  },
  otpContainer: {
    flexDirection: "row",
    gap: Spacing.x5,
    justifyContent: "center",
    marginTop: Spacing.x5,
    marginVertical: Spacing.x5,
  },
  otpTextInputStyle: {
    borderWidth: 2,
    borderRadius: Spacing.x2,
    // fontSize: 10,
    borderBottomWidth: 1,
    color: "DarkGreen",
    fontFamily: "playfair",
  },
  labelContainer: {
    marginTop: Spacing.x5,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  verificationCode: {
    marginVertical: Spacing.x5,
    color: Colors.Dark200,
    textAlign: "center",
  },
  resendText: {
    color: Colors.Dark300,
  },
  backBtn: {
    paddingRight: Spacing.x8,
    paddingBottom: Spacing.x8,
    position: "absolute",
    left: Spacing.x4,
    top: Spacing.x5,
    textDecorationLine: "underline",
  },
});

export default styles;
