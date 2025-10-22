import Colors from "@/constants/Colors";
import Metrics, {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  customHeaderContainer: {
    position: "relative",
    minHeight: verticalScale(40),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: verticalScale(24),
    marginBottom: verticalScale(21),
  },
  logoContainer: {
    position: "absolute",
    left: Metrics.screenWidth / 2,
    transform: [{ translateX: -50 }],
  },
  logo: {
    width: moderateScale(83),
    height: moderateScale(34),
    resizeMode: "contain",
  },
  backButtonContainer: {
    transform: [{ rotate: "180deg" }],
    padding: Spacing.x1,
    marginHorizontal: Spacing.x3,
  },
  nameContainer: {
    display: "flex",
    marginLeft: "2%",
  },
  userName: {
    fontSize: 12,
    fontWeight: "400",
    letterSpacing: 0.5,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: "500",
    lineHeight: 30,
    letterSpacing: 0.5,
  },
  icons: {
    flexDirection: "row",
    gap: moderateScale(8),
  },
  bellIcon: {
    borderWidth: 1,
    borderColor: Colors.Neutral300,
    backgroundColor: Colors.Neutral200,
  },
  notificationBtn: {
    width: horizontalScale(40),
    height: horizontalScale(40),
    borderRadius: horizontalScale(20),
    backgroundColor: Colors.Neutral100,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.Neutral300,
    justifyContent: "center",
  },
  burgerBtn: {
    paddingHorizontal: Spacing.x3,
  },
  ArrowIcon: {
    borderRadius: moderateScale(50),
    backgroundColor: Colors.Gold,
    width: moderateScale(40),
    height: moderateScale(40),
    justifyContent: "center",
    alignItems: "center",
  },
});

export default styles;
