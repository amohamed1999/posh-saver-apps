import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    gap: Spacing.x4,
    height:"100%",
    padding:moderateScale(18),
    backgroundColor:Colors.Neutral0,
    borderTopLeftRadius: moderateScale(24),
    borderTopRightRadius: moderateScale(24),
     position: "relative",
        zIndex: 5,
        bottom:moderateScale(24),

  },
  balanceContainer: {
    alignItems: "center",
    marginTop: Spacing.x12,
    gap: Spacing.x1,
  },
  tabContainer: {
    alignItems: "center",
    flexDirection: "row",
    backgroundColor: Colors.Neutral100,
    borderRadius: Spacing.x7,
    marginTop:16,
  },
  btnCustomStyle: {
    width: "100%",
    borderRadius: moderateScale(100),
    paddingVertical: moderateScale(6.5),
  },

  activeBtnCustomStyle: {
    backgroundColor: Colors.Primary300,
  },
});

export default styles;
