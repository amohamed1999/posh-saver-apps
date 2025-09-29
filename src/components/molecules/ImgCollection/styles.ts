import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  imgCollectionContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 5,
  },
  imageItemContainer: {
    position: "relative",
  },
  imageOverlay: {
    opacity: 0.5,
    position: "absolute",
    top: 0,
    left: 0,
    width: moderateScale(100),
    height: moderateScale(100),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.Dark,
    borderRadius: moderateScale(8),
  },
  imginside: {
    width: moderateScale(100),
    height: moderateScale(100),
    borderRadius: moderateScale(8),
  },
});

export default styles;
