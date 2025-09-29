import { StyleSheet } from "react-native";
import Spacing from "@/constants/Spacing";
import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";

const styles = StyleSheet.create({
  main: {
    flexDirection: "column",
    gap: Spacing.x4,
    marginTop: Spacing.x3,
  },
  viewContainer: {
    width: "100%",
    gap: moderateScale(16),
  },
  cancelRequestBtn: {
    width: "100%",
    borderRadius: moderateScale(28),
  },
  customerInfo: {
    flexDirection: "column",
  },
  customStyle: {
    paddingVertical: moderateScale(8),
  },
  roomText_container: {
    paddingVertical: Spacing.x3,
    paddingHorizontal: Spacing.x5,

    marginTop: Spacing.x3,
  },
  gold: {
    color: Colors.Gold,
  },

  modalCloseIcon: {
    position: "absolute",
    top: 50,
    right: 24,
    zIndex: 999,
  },
});

export default styles;
