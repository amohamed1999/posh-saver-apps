import { I18nManager, StyleSheet } from "react-native";
import Colors from "@/constants/Colors";
import GlobalStyles from "@/constants/GlobalStyles";
import { moderateScale, verticalScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";

const styles = StyleSheet.create({
  errorBorder: {
    borderColor: Colors.Danger700,
    borderWidth: 1,
  },
  errorText: {
    ...GlobalStyles.font400,
    color: Colors.Danger700,
  },
  hintText: {
    color: Colors.Gold,
    ...GlobalStyles.font400,
  },
  input: {
    color: Colors.Dark,
    flex: 1,
    fontSize: moderateScale(14),
    textAlign: I18nManager.isRTL ? "right" : "left",
    textAlignVertical: "center",
    width: "100%",
    ...GlobalStyles.font400,
  },
  inputContainer: {
    alignItems: "center",
    backgroundColor: Colors.White,
    borderColor: Colors.Gray,
    borderRadius: moderateScale(10),
    borderWidth: 1,
    flexDirection: "row",
    height: Spacing.x14,

    marginTop: Spacing.x1,
    // paddingHorizontal: Spacing.x4,
  },
  labelText: {
    color: Colors.Dark,
    marginStart: Spacing.x1,

    ...GlobalStyles.font400,
  },
  spaceAround: { marginHorizontal: Spacing.x1 },
  spaceBottom: { marginBottom: Spacing.x4 },
  spaceEnd10: { marginEnd: Spacing.x2 },
  textAreaContainer: {
    alignItems: "flex-start",
    height: verticalScale(140),
    // paddingVertical: Spacing.x5,
  },
  textAreaInput: {
    marginTop: -Spacing.x2,
    textAlignVertical: "top",
  },
});

export default styles;
