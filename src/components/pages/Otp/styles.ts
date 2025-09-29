import { StyleSheet } from "react-native";
import Spacing from "@/constants/Spacing";
import Colors from "@/constants/Colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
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
    borderWidth: 1,
    borderColor: "#FFFFFF33",
    borderRadius: Spacing.x2,
    color: "white",
    borderBottomWidth: 1,
  },
  labelContainer: {
    marginTop: Spacing.x5,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  verificationCode: {
    marginVertical: Spacing.x5,
    color: Colors.White,
    textAlign: "center",
  },
  resendText: {
    color: Colors.Gold,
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
