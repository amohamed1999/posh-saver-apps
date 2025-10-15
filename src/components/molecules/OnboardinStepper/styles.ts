import { StyleSheet } from "react-native";
import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";

const styles = StyleSheet.create({
  StepInnercontainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop:27
  },
  step: {
    width: moderateScale(50),
    height: 4,
    borderRadius: 3,
    marginHorizontal: 4,
  },
  activeStep: {
    backgroundColor: Colors.Gold,
  },
  inactiveStep: {
    backgroundColor: Colors.DimmedBrown,
  },
});

export default styles;
