import Colors from "@/constants/Colors";
import GlobalStyles from "@/constants/GlobalStyles";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  scene: {
    flex: 1,
  },
  tabBar: {
    ...GlobalStyles.rowJustifyBetween,
    backgroundColor: Colors.Gray,
    borderRadius: moderateScale(9),
    marginBottom: Spacing.x6,
  },
  tabLabelContainer: {
    ...GlobalStyles.vhCentering,
    flex: 1,
    height: Spacing.x10,
    margin: Spacing.x1,
  },
  indicator: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.White,
    zIndex: 0,
    borderRadius: moderateScale(10),
  },
});

export default styles;
