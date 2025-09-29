import { moderateScale } from "@/constants/Metrics";
import { StyleSheet } from "react-native";
import Spacing from "@/constants/Spacing";
import Colors from "@/constants/Colors";

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1,
    backgroundColor: "transparent",
    padding: Spacing.x3,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomColor: Colors.Neutralborder,
    borderBottomWidth: Spacing.x1,
    paddingVertical: moderateScale(16),
  },
  cardContainerBorderless: {
    flex: 1,
    backgroundColor: "transparent",
    padding: Spacing.x3,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: moderateScale(16),
  },
  quotationDetails: {
    flex: 1,
    flexDirection: "row",
    gap: moderateScale(5),
  },
  titleAndServiceType: {
    flex: 1,
    gap: moderateScale(10),
  },
});

export default styles;
