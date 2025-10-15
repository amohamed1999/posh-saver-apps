import { horizontalScale, verticalScale } from "@/constants/Metrics";
import { StyleSheet } from "react-native";
import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
  Imgcontainer: {
    width: horizontalScale(44),
    height: verticalScale(44),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.Neutral100,
    marginRight: moderateScale(10),
    borderRadius: "50%",
  },
  notificationDetails: {
    flex: 1,
  },
  notifTime: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  time: {
    alignItems: "flex-end",
  },
  ball: {
    width: moderateScale(10),
    height: moderateScale(10),
    backgroundColor: Colors.Secondary300,
    borderRadius: "50%",
    marginLeft: moderateScale(2),
    marginTop: moderateScale(3),
  },
});

export default styles;
