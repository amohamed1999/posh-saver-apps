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
    marginBottom: verticalScale(16),
    width: "100%",
  },
  headerTitle: {
    flex: 1,
    display: "flex",
    alignItems: "center",
  },
  ArrowIcon: {
    borderRadius: moderateScale(50),
    backgroundColor: Colors.Neutral100,
    width: moderateScale(40),
    height: moderateScale(40),
    justifyContent: "center",
    alignItems: "center",
    borderWidth: moderateScale(1),
    borderColor: Colors.Neutral300,
  },
});

export default styles;
