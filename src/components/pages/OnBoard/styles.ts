import { StyleSheet } from "react-native";
import Spacing from "@/constants/Spacing";
import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  customContainerStyle: {
    backgroundColor: Colors.DarkGreenOverlay,
  },
  container: {
    flex: 1,
    position: "relative",
    alignContent: "center",
    gap: moderateScale(80),
    top: moderateScale(40),
  },
  content: {
    marginTop: 16,
  },
  flatListItemDescription: {
    marginTop: Spacing.x6,
    maxWidth: 278,
    fontSize: 12,
    lineHeight: 19,
  },
  linkContainer: {
    textAlign: "center",
    alignItems: "center",
    paddingBottom: Spacing.x3,
  },
  goldenLink: {
    color: Colors.Gold,
    textDecorationLine: "underline",
  },
  authBtnsContainer: {
    flexDirection: "row",
    gap: Spacing.x4,
    position: "absolute",
    bottom: Spacing.x14,
    left: Spacing.x4,
  },
  MainauthBtnsContainer: {
    position: "absolute",
    bottom: Spacing.x14,
    width: "100%",
  },
  continue: {
    marginVertical: Spacing.x4,
    justifyContent: "center",
    alignItems: "center",
    left: Spacing.x4,
  },
  loginBtn: {
    flex: 1,
    backgroundColor: Colors.Secondary300,
  },
  facebtn: {
    backgroundColor: Colors.Secondary300,
    borderRadius: 28,
  },
  activeStep: {
    backgroundColor: "#F8C471",
  },
  inactiveStep: {
    backgroundColor: "#5C4000",
  },
});

export default styles;
