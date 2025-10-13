import { StyleSheet } from "react-native";
import Colors from "@/constants/Colors";
import Metrics from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: Metrics.generalSpacingValue,
    width: Metrics.screenWidth,
  },
  innerConatiner: {
    backgroundColor: Colors.Neutral100,
    flex: 1,
  },
  paddingHorizontal0: {
    paddingHorizontal: 0,
  },
});

export default styles;
