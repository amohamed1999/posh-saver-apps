import { StyleSheet } from "react-native";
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
  modalCloseIcon: {
    position: "absolute",
    top: 50,
    right: 24,
    zIndex: 999,
  },
});

export default styles;
