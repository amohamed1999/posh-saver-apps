/* eslint-disable react-native/sort-styles */
import { I18nManager, StyleSheet } from "react-native";
import Metrics from "./Metrics";

const GlobalStyles = StyleSheet.create({
  /* FONTS */
  font300: {
    fontFamily: "font300",
  },
  font400: {
    fontFamily: "font400",
  },
  font500: {
    fontFamily: "font500",
  },
  font600: {
    fontFamily: "font600",
  },

  mainContainer: {
    padding: Metrics.generalSpacingValue,
  },
  flatlistProductColumnWrapper: {
    padding: Metrics.generalSpacingValue,
    paddingVertical: "2%",
  },
  fullSize: {
    flex: 1,
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
  },
  rowJustifyBetween: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  vhCentering: {
    alignItems: "center",
    justifyContent: "center",
  },
  flipInArabic: {
    transform: [{ scaleX: I18nManager.isRTL ? -1 : 1 }],
  },
});

export default GlobalStyles;
