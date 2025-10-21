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
    color: Colors.Dark100,
    flex: 1,
    fontSize: moderateScale(16),
    textAlign: I18nManager.isRTL ? "right" : "left",
    width: "100%",
    fontWeight: 400,
    fontFamily: "Poppins_400Regular",
    paddingHorizontal: moderateScale(14),
  },
  inputContainer: {
    alignItems: "center",
    backgroundColor: Colors.White,
    borderColor: Colors.Gray,
    borderRadius: moderateScale(10),
    borderWidth: 1,
    flexDirection: "row",
    height: Spacing.x13,
  },
  labelText: {
    color: Colors.Dark,
    marginStart: Spacing.x1,

    ...GlobalStyles.font400,
  },
  spaceAround: { marginHorizontal: Spacing.x1 },
  spaceEnd10: { marginEnd: Spacing.x2 },
  textAreaContainer: {
    alignItems: "flex-start",
    height: verticalScale(140),
  },
  textAreaInput: {
    marginTop: -Spacing.x2,
    textAlignVertical: "top",
  },
});

export default styles;
