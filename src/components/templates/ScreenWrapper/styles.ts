import { StyleSheet } from "react-native";
import Colors from "@/constants/Colors";
import Metrics, { moderateScale } from "@/constants/Metrics";

const styles = StyleSheet.create({
  innerConatiner: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: moderateScale(16),
    width: Metrics.screenWidth,
  },
  conatiner: {
    backgroundColor: Colors.Primary300,
    flex: 1,
  },
  paddingHorizontal0: {
    paddingHorizontal: 0,
  },
});

export default styles;
