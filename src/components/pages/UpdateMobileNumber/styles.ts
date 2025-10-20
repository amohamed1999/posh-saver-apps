import Colors from "@/constants/Colors";
import { moderateScale, verticalScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  cardContainer: {
    marginVertical: verticalScale(20),
  },
  container: {
    flex: 1,
    justifyContent: "center",
  },
  registerContainer: {
    paddingHorizontal: moderateScale(18),
    paddingVertical: moderateScale(28),
    borderRadius: moderateScale(9.32),
    borderWidth: 1,
    borderColor: Colors.Neutral300,
    marginTop: moderateScale(16),
  },
  formContainer: {
    marginTop: moderateScale(30),
    gap: moderateScale(8),
  },
  placeHolderFontSize: {
    fontSize: moderateScale(16),
  },
  placeholderStyle: {
    color: Colors.Dark,
    width: "100%",
  },
  selectInputHeight: {
    height: moderateScale(56),
    marginBottom: moderateScale(16),
  },
  inputSearchStyle: {
    borderRadius: moderateScale(8),
    borderColor: Colors.Neutral300,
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
    borderColor: Colors.Neutral300,
    backgroundColor: "transparent",
    paddingHorizontal: moderateScale(21),
    color: Colors.Dark,
  },
  iconContainer: {
    width: moderateScale(54),
    height: moderateScale(54),
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: Colors.Neutral300,
    borderRadius: moderateScale(8),
  },
  nameContainer: {
    // flexDirection: "row",
    justifyContent: "space-between",
    gap: moderateScale(8),
  },
  inputWrapper: {
    flex: 1,
  },
  EditinputWrapper: {
    flexDirection: "row",
  },
  inputSearchContainerStyle: {
    width: moderateScale(375),
    paddingTop: 15,
  },
  descContainer: {
    gap: moderateScale(16),
  },
  line: {
    width: "100%",
    height: 1,
    marginVertical: moderateScale(15),
    backgroundColor: "transparent",
  },
  detailsItemContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  detailsItem: {
    display: "flex",
    gap: Spacing.x2,
    flex: 0.9,
  },

  title: {
    paddingTop: Spacing.x5,
  },
  detailstitle: {
    marginBottom: Spacing.x4,
  },
  editBtn: {
    justifyContent: "flex-end",
    flex: 0.1,
  },
  nameInputsContainer: {
    width: "100%",
    display: "flex",
    gap: Spacing.x2,
  },
});

export default styles;
