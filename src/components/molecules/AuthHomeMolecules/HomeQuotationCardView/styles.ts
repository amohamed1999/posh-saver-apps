import { moderateScale, verticalScale } from "@/constants/Metrics";
import { StyleSheet } from "react-native";
import Colors from "@/constants/Colors";

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  quotationDetails: {
    flex: 1,
    flexDirection: "row",
  },
  iconContainer: {
    width: moderateScale(48),
    height: verticalScale(48),
    alignItems: "center",
    justifyContent: "center",
  },
  titleAndServiceType: {
    flex: 1,
  },
  seprator: {
    height: 1,
    backgroundColor: Colors.Gray,
  },
});

export default styles;
