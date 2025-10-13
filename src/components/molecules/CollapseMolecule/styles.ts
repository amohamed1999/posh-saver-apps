import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.Neutral0,
    borderRadius: moderateScale(18),
    borderWidth: 1,
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(16),
    borderColor:Colors.Neutral300,
    marginBottom:moderateScale(8)
  },
  header: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: moderateScale(10),
  },

  content: {
    padding: moderateScale(10),
    backgroundColor: "transparent",
  },
  Arrow: {
    width: moderateScale(24),
    height: moderateScale(24),
  },
  ArrowRotated: {
    width: moderateScale(24),
    height: moderateScale(24),
    transform: [{ rotate: "180deg" }],
  },
});

export default styles;
