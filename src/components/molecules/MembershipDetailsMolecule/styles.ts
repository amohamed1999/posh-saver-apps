import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  parent: {
    backgroundColor: Colors.Neutral0,
    marginTop: moderateScale(16),
    borderWidth: moderateScale(1),
    borderColor: Colors.Neutral300,
    borderRadius: Spacing.x4,
  },
  image: {
    height: moderateScale(100),
    justifyContent: "center",
  },
  overlay: {
    backgroundColor: "rgba(0,0,0,0.8)",
    flex: 1,
    justifyContent: "center",
    borderRadius: moderateScale(16),
    overflow: "hidden",
  },
  title: {
    paddingLeft: moderateScale(16),
    textTransform:"capitalize"
  },
  content: {
    padding: moderateScale(16),
    gap: moderateScale(16),
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  button: {
    flexDirection: "row",
    backgroundColor: Colors.Secondary400,
    borderRadius: Spacing.x2,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.x2,
    gap: moderateScale(8),
  },
  space:{
    marginLeft:8
  }
});
