import { StyleSheet } from "react-native";
import Colors from "@/constants/Colors";
import Spacing from "@/constants/Spacing";

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.chatBg,
  },
  sendIcon: {
    fontSize: 20,
    color: Colors.White,
    paddingLeft: 3,
  },
  attachIcon: {
    fontSize: 20,
    color: Colors.chatAttach,
  },
  ReplyView: {
    borderColor: "#262626",
    borderWidth: 2,
    borderRadius: 20,
    padding: 2,
    paddingRight: 15,
    paddingLeft: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    alignItems: "center",
  },
  imginside: {
    width: 50,
    height: 50,
  },
  MoreOptions: {
    width: "30%",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 20,
  },
  reactsView: {
    flexWrap: "wrap",
    justifyContent: "center",
    display: "flex",
    flexDirection: "row",
    marginTop: 30,
    gap: 16,
  },
  reactionRow: {
    width: "80%",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  userInfo: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  userAvatar: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: 62,
    height: 62,
    backgroundColor: Colors.DarkBrown,
    borderRadius: 50,
  },
  isReacted: {
    justifyContent: "center",
    alignItems: "center",
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.LightGrey,
  },
  messageSeparatorContainer: {
    display: "flex",
    alignItems: "center",
  },
  scrollToBottomBtn: {
    display: "flex",
    borderRadius: 999999,
    backgroundColor: Colors.chatBgLight,
    padding: 10,
  },
  arrowDownIcon: {
    transform: [{ rotate: "-90deg" }],
  },
  isHidden: {
    display: "none",
  },
  newMsgIndicator: {
    display: "flex",
    position: "absolute",
    top: 0,
    left: 0,
    backgroundColor: "#1dc071",
    width: 10,
    height: 10,
    borderRadius: 99999,
  },

  suggestedUserComponentStyle: {
    alignItems: "center",
    paddingHorizontal: 10,
    height: 50,
    flexDirection: "row",
  },
  mentionStyle: {
    fontWeight: "500",
    color: "blue",
  },
  scrollContainer: {
    position: "absolute",
    top: -120,
    right: 10,
    flexDirection: "column",
    gap: 14,
  },
  scrollToMentionBtn: {
    display: "flex",
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#866f26",
  },
  modalCloseIcon: {
    position: "absolute",
    top: 50,
    right: 24,
    zIndex: 999,
  },
  header: {
    backgroundColor: Colors.DarkBlue,
    paddingHorizontal: Spacing.x4,
  },
});

export default styles;
