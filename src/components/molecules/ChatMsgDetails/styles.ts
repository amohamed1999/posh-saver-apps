import Colors from "@/constants/Colors";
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
    maxWidth: "80%",
  },
  chatinnerView: {
    backgroundColor: Colors.chatMsgBgLeft,
    padding: 10,
    borderRadius: 12,
    borderBottomLeftRadius: 0,
    marginBottom: 10,
    marginLeft: 5,
  },
  chatinnerViewFrom: {
    backgroundColor: Colors.chatMsgBgRight,
    padding: 10,
    borderRadius: 12,
    borderBottomRightRadius: 0,
    marginBottom: 10,
    marginRight: 5,
  },
  timeView: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginLeft: 15,
    marginTop: 20,
  },
  tick: {
    width: horizontalScale(18),
    height: verticalScale(18),
  },
  userimgicon: {
    marginBottom: 30,
    alignSelf: "flex-end",
    backgroundColor: Colors.chatMsgBgLeft,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 40,
  },
  userimgiconfrom: {
    marginBottom: 30,
    alignSelf: "flex-end",
    backgroundColor: Colors.chatMsgBgRight,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 40,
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
  reactsContainer: {
    alignSelf: "flex-start",
    backgroundColor: Colors.chatMsgBgLeft,
    borderRadius: 20,
  },
  reactsContainerFrom: {
    alignSelf: "flex-end",
    backgroundColor: Colors.chatMsgBgRight,
    borderRadius: 20,
  },
  reactsView: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    padding: 10,
    gap: 4,
  },
});

export default styles;
