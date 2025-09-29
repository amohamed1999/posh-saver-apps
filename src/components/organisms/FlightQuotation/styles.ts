import { moderateScale, verticalScale } from "@/constants/Metrics";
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
  rowJustifyBetween: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  viewContainer: {
    width: "100%",
    marginBottom: Spacing.x6,
    gap: moderateScale(16),
  },
  confirmationTextContainer: {
    paddingVertical: Spacing.x4,
    paddingHorizontal: Spacing.x5,
    borderRadius: Spacing.x4,
    borderWidth: moderateScale(1),
    borderColor: Colors.LightGrey,
    marginVertical: Spacing.x3,
  },

  customerInfo: {
    flexDirection: "column",
    gap: Spacing.x3,
    marginTop: Spacing.x6,
  },
  passengerContainer: {
    marginTop: Spacing.x3,
  },

  passengerInfo: {
    flexDirection: "column",
    gap: Spacing.x5,
    marginTop: Spacing.x6,
  },

  routesContainer: {
    marginTop: Spacing.x4,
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

  underlineSeparator: {
    width: "100%",
    height: verticalScale(16),
    borderBottomWidth: moderateScale(3),
    borderBottomColor: Colors.White,
  },
  roomText_container: {
    paddingVertical: Spacing.x3,
    paddingHorizontal: Spacing.x5,
    borderWidth: 1,
    borderColor: Colors.LightGrey,
    borderRadius: Spacing.x4,
  },
  airportDetailsColumn: {
    gap: moderateScale(5),
  },
  datesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.x8,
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
});

export default styles;
