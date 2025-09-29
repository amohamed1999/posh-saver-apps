import { horizontalScale, verticalScale } from "@/constants/Metrics";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  logo: {
    width: horizontalScale(40),
    height: verticalScale(40),
    position: "absolute",
    bottom: 20,
  },
  chatView: {
    flexDirection: "row",
    width: "100%",
  },
  chatViewfrom: {
    width: "100%",
    flexDirection: "row-reverse",
  },
  chatMainView: {
    width: "auto",
  },
  chatinnerView: {
    backgroundColor: "lightgray",
    padding: 10,
    borderRadius: 12,
    borderBottomLeftRadius: 0,
    marginBottom: 10,
    marginLeft: 5,
  },
  chatinnerViewFrom: {
    backgroundColor: "lightgray",
    padding: 10,
    borderRadius: 12,
    borderBottomRightRadius: 0,
    marginBottom: 10,
    marginRight: 5,
  },
  timeView: {
    flexDirection: "row",
    marginLeft: 15,
  },
  tick: {
    width: horizontalScale(18),
    height: verticalScale(18),
  },
  imginside: {
    width: 100,
    height: 100,
    maxWidth: "100%",
    marginTop: 10,
  },
  userimgicon: {
    backgroundColor: "#171717",
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 40,
    position: "relative",
    top: "8%",
  },
  userimgiconfrom: {
    backgroundColor: "#251D11",
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 40,
    position: "relative",
    top: "8%",
  },
  userimgLogo: {
    width: 50,
    height: "auto",
    justifyContent: "center",
    position: "relative",
    top: "15%",
  },
  link: {
    color: "blue",
  },
  msgHeader: {
    gap: 15,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  MoreOptions: {
    width: "30%",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 20,
  },
  sendIcon: {
    fontSize: 20,
    color: "#D4A742",
  },
  menuIconContainer: {
    transform: [{ rotate: "90deg" }],
  },
});

export default styles;
