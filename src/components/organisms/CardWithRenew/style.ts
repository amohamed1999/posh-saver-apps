import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";
import { moderateScale} from "@/constants/Metrics";

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
  },
  cardInfoContainer: {
    display: "flex",
    flexDirection: "row",
    borderRadius: moderateScale(8),
    marginBottom: Spacing.x4,
    height: moderateScale(78),
    width: "100%",
    alignItems:"center",
    justifyContent:"space-between",
    padding:moderateScale(16)
  },
  cardDetailsContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems:"center",
    height:"100%"
  },
});

export default styles;
