import Colors from "@/constants/Colors";
import { moderateScale, verticalScale } from "@/constants/Metrics";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  pageHeader: {
    position: "relative",
    minHeight: verticalScale(40),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: verticalScale(24),
    marginBottom: verticalScale(21),
    width: "100%",
  },
  headerTitle: {
    flex: 1,
    display: "flex",
    alignItems: "center",
  },
  ArrowIcon: {
    borderRadius: moderateScale(50),
    backgroundColor: Colors.Neutral300,
    width: moderateScale(40),
    height: moderateScale(40),
    justifyContent: "center",
    alignItems: "center",
  },
});

export default styles;
