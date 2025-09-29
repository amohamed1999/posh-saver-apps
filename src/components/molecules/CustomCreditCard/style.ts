import Colors from "@/constants/Colors";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    position: "relative",
    overflow: "hidden",
    borderRadius: 10,
  },
  card: {
    // position: "relative",

    overflow: "hidden",

    width: "100%",
    height: verticalScale(216),

    backgroundColor: Colors.Dark,
    borderRadius: 10,
  },
  cardImage: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: verticalScale(216),
  },
  cardNameWrapper: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  transparentGradient: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  first: {
    position: "absolute",

    display: "flex",
    top: verticalScale(130),
    left: horizontalScale(21),

    fontSize: moderateScale(21),
    fontWeight: 400,
    letterSpacing: moderateScale(6.09),
    lineHeight: moderateScale(23),
  },

  second: {
    position: "absolute",

    display: "flex",
    top: verticalScale(161),
    left: horizontalScale(21),

    fontSize: 11,
    fontWeight: 400,
    letterSpacing: moderateScale(0.66),
  },

  third: {
    position: "absolute",

    display: "flex",
    top: verticalScale(180),
    left: horizontalScale(21),

    fontSize: moderateScale(18),
    fontWeight: 700,
  },

  fourth: {
    position: "absolute",

    display: "flex",
    top: verticalScale(178),
    left: horizontalScale(240),

    fontSize: moderateScale(22),
    fontWeight: 400,
    textTransform: "uppercase",
  },

  cardNumberContainer: {
    position: "absolute",

    top: verticalScale(130),
    left: horizontalScale(21),

    display: "flex",
    flexDirection: "row",
    gap: Spacing.x4,
  },

  cardNumberGroup: {
    display: "flex",
    flexDirection: "row",
  },

  cardExpiryLetters: {
    position: "absolute",
    top: verticalScale(162),
    left: horizontalScale(30),

    display: "flex",
    flexDirection: "row",
  },

  expiryLetterSize: {
    maxHeight: verticalScale(10),
    marginLeft: horizontalScale(-8),
  },

  cardNameLetters: {
    position: "absolute",
    top: verticalScale(182),
    left: horizontalScale(25),
    display: "flex",
    flexDirection: "row",
  },

  nameLetterSize: {
    maxHeight: verticalScale(20),
    marginLeft: horizontalScale(-2),
  },
});

export default styles;
