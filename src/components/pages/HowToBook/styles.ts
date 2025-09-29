import Colors from "@/constants/Colors";
import Metrics, { moderateScale } from "@/constants/Metrics";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  flatListContainer: {
    flex: 1,
    marginBottom: moderateScale(50),
  },
  flatListIMaintem: {
    alignItems: "center",
    gap: moderateScale(20),
    marginVertical: moderateScale(10),
  },
  flatListItem: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    width: Metrics.screenWidth - (7 / 100) * Metrics.screenWidth,
    gap: moderateScale(20),
  },
  flatListNumber: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: Colors.Gold,
    justifyContent: "center",
    alignItems: "center",
  },
  flatListtxt: {
    flex: 1,
    gap: moderateScale(8),
  },
  flatListItemDescription: {
    maxWidth: moderateScale(285),
  },

  flatListItemImage: {
    width: moderateScale(50),
    height: moderateScale(58),
    borderRadius: 10,
  },
  nextBtn: {
    width: "100%",
  },
});

export default styles;
