import { StyleSheet } from "react-native";
import { moderateScale } from "@/constants/Metrics";
import Colors from "@/constants/Colors";
import Spacing from "@/constants/Spacing";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: Colors.White,
  },
  registerContainer: {
    paddingHorizontal: moderateScale(18),
    paddingVertical: moderateScale(28),
    marginTop: moderateScale(16),
  },
  TextContainer: {
    marginTop: Spacing.x7,
    gap: 6,
  },
  formContainer: {
    marginTop: moderateScale(30),
    gap: moderateScale(8),
  },
  placeHolderFontSize: {
    fontSize: moderateScale(16),
  },
  placeholderStyle: {
    color: Colors.Dark300,
    width: "100%",
  },
  selectInputHeight: {
    height: moderateScale(56),
    marginBottom: moderateScale(16),
  },
  inputSearchStyle: {
    borderRadius: moderateScale(8),
    borderColor: Colors.Neutral300,
    width: "80%",
    paddingVertical: moderateScale(6),
    margin: "auto",
  },
  mobileCodeWidth: { width: "100%" },
  inputContainer: {
    width: "100%",
    alignItems: "center",
    borderRadius: moderateScale(8),
    borderWidth: 1,
    borderColor: Colors.Neutral300,
    backgroundColor: "transparent",
    paddingHorizontal: moderateScale(21),
    color: Colors.Dark,
  },
  nameContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: moderateScale(16),
  },
  inputWrapper: {
    flex: 1,
  },
  inputSearchContainerStyle: {
    width: moderateScale(375),
    paddingTop: 15,
  },
  descContainer: {
    justifyContent: "center",
    textAlign: "center",
    alignItems: "center",
    flexDirection: "row",
    // gap: moderateScale(16),
  },
});

export default styles;
