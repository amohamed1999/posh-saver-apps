import { View, StyleSheet } from "react-native";
import { moderateScale } from "@/constants/Metrics";

const styles = StyleSheet.create({
  container: {
    gap: moderateScale(10),
  },
  name: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: moderateScale(10),
  },
});

export default styles;
