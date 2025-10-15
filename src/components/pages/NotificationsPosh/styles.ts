import { StyleSheet } from "react-native";
import Colors from "@/constants/Colors";
import Spacing from "@/constants/Spacing";
import { moderateScale } from "@/constants/Metrics";

const styles = StyleSheet.create({
  header: {
    margin: moderateScale(10),
  },
  scrolllview: {
    marginBottom: moderateScale(0),
    overflow: "scroll",
  },
  filter: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: Spacing.x5,
    borderRadius: Spacing.x7,
  },
  filterItem: {
    backgroundColor: Colors.BrandBlue,
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(6),
    borderRadius: Spacing.x7,
  },
  active_FilterItem: {
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(6),
    borderRadius: Spacing.x7,
    borderColor: Colors.Gold,
    borderWidth: 1,
  },
  container: {
    marginHorizontal: moderateScale(2),
    marginVertical: moderateScale(8),
    backgroundColor: Colors.Neutral0,
    borderWidth: moderateScale(1),
    borderColor: Colors.Neutral300,
    borderRadius: moderateScale(16),
    padding: moderateScale(16),
  },
  containerIcon: {
    alignItems: "center",
    gap: moderateScale(50),
  },
  content: {
    alignItems: "center",
    gap: moderateScale(16),
  },
  desc: {
    textAlign: "center",
  },
});

export default styles;
