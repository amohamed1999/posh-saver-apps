import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: Spacing.x4,
    marginTop: moderateScale(24),
  },
  textCustomStyle:{
    marginLeft:moderateScale(8),
    flex:1,
    backgroundColor:Colors.Primary300
  }
});

export default styles;
