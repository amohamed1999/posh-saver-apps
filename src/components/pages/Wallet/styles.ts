import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  headerGradient: {
    flex: 1,
    paddingBottom: moderateScale(48),
  },
  headerContainer: {
    paddingHorizontal: moderateScale(16),
  },
  container: {
    gap: Spacing.x4,
    flex: 1,
    padding: moderateScale(16),
    backgroundColor: Colors.Neutral100,
    borderTopLeftRadius: moderateScale(24),
    borderTopRightRadius: moderateScale(24),
    position: "relative",
    zIndex: 5,
    bottom: moderateScale(24),
  },
  tabContainer: {
    alignItems: "center",
    flexDirection: "row",
    backgroundColor: Colors.Neutral200,
    borderWidth: 1,
    borderColor: Colors.Neutral300,
    borderRadius: Spacing.x7,
    padding: moderateScale(1),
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
