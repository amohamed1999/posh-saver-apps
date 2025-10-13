import Colors from "@/constants/Colors";
import { moderateScale, verticalScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  cardContainer: {
    marginVertical: verticalScale(20),
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(4),
  },

  circleeditContainer: {
    width: moderateScale(48),
    height: moderateScale(48),
    borderRadius: moderateScale(28),
    backgroundColor: Colors.Gold,
    justifyContent: "center",
    alignItems: "center",
  },

  selectInputHeight: {
    height: moderateScale(56),
    marginBottom: moderateScale(16),
  },

  inputSearchStyle: {
    borderRadius: moderateScale(8),
    borderColor: Colors.Gold,
    width: "80%",
    paddingVertical: moderateScale(6),
    margin: "auto",
  },

  mobileCodeWidth: { width: "100%" },

  inputContainer: {
    width: "100%",
    alignItems: "center",
    borderRadius: moderateScale(15),
    borderWidth: 1,
    borderColor: Colors.Gold,
    backgroundColor: "transparent",
    paddingHorizontal: moderateScale(21),
    color: Colors.White,
  },

  leftSideitem: {
    display: "flex",
    flexDirection: "row",
    gap: Spacing.x2,
    alignItems: "center",
  },

  fullWidthContainer: {
    width: "100%",
  },

  listitem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    padding: moderateScale(15),
    borderBottomWidth: 1,
    borderBottomColor: Colors.Neutral300,
  },
  btn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  btnContainer: {
    borderWidth: 1,
    borderBottomWidth: 1,
    paddingVertical: moderateScale(12),
    borderRadius: moderateScale(48),
    borderColor: Colors.Danger800,
  },
  profileTabContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(20),
    flex: 1,
  },

  membershipNameChip: {
    borderRadius: moderateScale(50),
    paddingHorizontal: moderateScale(13.5),
    paddingVertical: moderateScale(5),
  },

  membershipNameContainer: {
    gap: moderateScale(4),
    flex: 1,
    alignItems: "flex-start",
  },

  circleContainer: {
    width: moderateScale(76),
    height: moderateScale(76),
    borderRadius: moderateScale(50),
    backgroundColor: Colors.White,
    alignItems: "center",
    justifyContent: "center",
  },

  innerCircle: {
    width: moderateScale(74),
    height: moderateScale(74),
    borderRadius: moderateScale(39),
    backgroundColor: Colors.Neutral200,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default styles;
