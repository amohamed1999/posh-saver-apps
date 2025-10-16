import Colors from "@/constants/Colors";
import { moderateScale, verticalScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  formContainer: {
    marginTop: moderateScale(30),
    gap: moderateScale(8),
  },
  nameContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    gap: moderateScale(8),
  },
  inputContainer: {
    width: "100%",
    alignItems: "center",
    borderRadius: moderateScale(15),
    borderWidth: 1,
    borderColor: Colors.Neutral300,
    backgroundColor: "transparent",
    paddingHorizontal: moderateScale(21),
    color: Colors.Dark300,
  },
  placeholderStyle: {
    color: Colors.Dark,
    width: "100%",
  },
});

export default styles;
