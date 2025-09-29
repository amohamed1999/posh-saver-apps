import { horizontalScale, verticalScale } from "@/constants/Metrics";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
  Imgcontainer: {
    width: horizontalScale(44),
    height: verticalScale(44),
    alignItems: "center",
    justifyContent: "center",
  },
  notificationDetails: {
    flex: 1,
  },
  notifTime: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

export default styles;
