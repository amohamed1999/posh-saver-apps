import { moderateScale } from "@/constants/Metrics";
import { StyleSheet } from "react-native";
import Spacing from "@/constants/Spacing";
import Colors from "@/constants/Colors";

const styles = StyleSheet.create({
  confirmationNumber: {
    gap: Spacing.x2,
    justifyContent: "space-between",
    marginTop: Spacing.x3,
    flexDirection: "row",
  },
  viewContainer: {
    width: "100%",
    borderRadius: Spacing.x4,
    gap: moderateScale(16),
  },
  confirmationTextContainer: {
    paddingVertical: Spacing.x4,
    paddingHorizontal: Spacing.x5,
    borderRadius: Spacing.x4,
    borderWidth: 1,
    borderColor: Colors.LightGrey,
  },

  customerInfo: {
    flexDirection: "column",
    gap: Spacing.x3,
    marginTop: Spacing.x6,
  },
  passengerContainer: {
    padding: Spacing.x3,
  },

  passengerInfo: {
    flexDirection: "column",
    gap: Spacing.x5,
    marginTop: Spacing.x6,
  },

  routesContainer: {
    marginTop: Spacing.x4,
    paddingVertical: Spacing.x4,
    paddingHorizontal: Spacing.x3,
  },
  flightBorder: {
    borderRadius: Spacing.x4,
    borderWidth: moderateScale(1),
    borderColor: Colors.LightGrey,
  },
  refundableText: {
    color: Colors.Green,
  },
  nonRefundableText: {
    color: Colors.Red,
  },
  flightInfoGroupContainer: {
    flexDirection: "column",
    gap: Spacing.x5,
  },

  roomText_container: {
    paddingVertical: Spacing.x3,
    paddingHorizontal: Spacing.x5,
  },

  roomContainer: {
    gap: Spacing.x3,
    marginTop: Spacing.x2,
  },
  creditContainer: {
    gap: Spacing.x3,
  },
  creditText: { width: "50%" },
  creditResponse: { width: "50%", textAlign: "right" },
  priceContainer: { gap: Spacing.x3, marginTop: Spacing.x3 },
  gold: {
    color: Colors.Gold,
  },
});

export default styles;
