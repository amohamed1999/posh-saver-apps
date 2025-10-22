import { StyleSheet } from "react-native";
import Spacing from "@/constants/Spacing";
import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";

const styles = StyleSheet.create({
  tabContainer: {
    alignItems: "center",
    flexDirection: "row",
    backgroundColor: Colors.Neutral100,
    borderWidth: 1,
    borderColor: Colors.Neutral300,
    borderRadius: Spacing.x7,
  },
  btnContainer: {
    position: "relative",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  btnCustomStyle: {
    width: "100%",
    paddingVertical: moderateScale(6.5),
    borderRadius: Spacing.x14,
    backgroundColor: Colors.Primary300,
  },
});

export default styles;
