import { StyleSheet } from "react-native";
import Spacing from "@/constants/Spacing";
import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";

const styles = StyleSheet.create({
  viewContainer: {
    width: "100%",
    gap: moderateScale(16),
  },
  confirmationTextContainer: {
    paddingVertical: Spacing.x4,
    paddingHorizontal: Spacing.x5,
    borderRadius: Spacing.x4,
  },

  customerInfo: {
    flexDirection: "column",
    gap: Spacing.x3,
    marginTop: Spacing.x6,
  },

  passengerInfo: {
    flexDirection: "column",
    gap: Spacing.x5,
    marginTop: Spacing.x6,
  },

  roomText_container: {
    marginTop: Spacing.x3,
    paddingVertical: Spacing.x3,
    paddingHorizontal: Spacing.x5,
    borderWidth: 1,
    borderColor: Colors.LightGrey,
    borderRadius: Spacing.x4,
  },
  spaceTop: {
    marginTop: Spacing.x3,
  },
  spaceGap: {
    gap: Spacing.x4,
  },
  textGold: {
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
