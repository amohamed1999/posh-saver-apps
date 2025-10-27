import {StyleSheet} from "react-native";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import Colors from "@/constants/Colors";
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.Neutral0,
    marginTop: moderateScale(16),
    borderColor: Colors.Neutral300,
    borderWidth: 1,
    borderRadius: Spacing.x4,
  },
  content: {
    padding: moderateScale(16),
    gap: moderateScale(16),
  },
  firstDrowpdwon: {
    gap: Spacing.x1,
  },
  dropdown: {
    borderColor: Colors.Neutral300,
    borderWidth: moderateScale(1),
    borderRadius: Spacing.x2,
    paddingHorizontal: moderateScale(8),
    paddingVertical: moderateScale(12),
  },
  placeholderStyle: {
    color: Colors.Dark300,
    fontSize: moderateScale(16),
    fontFamily: "Poppins400",
  },
  itemTextStyle: {
    color: Colors.Dark300,
    fontSize: moderateScale(16),
    fontFamily: "Poppins400",
  },
  input: {
    width: "100%",
    borderWidth: moderateScale(1),
    borderColor: Colors.Neutral300,
    borderRadius: Spacing.x2,
    paddingHorizontal: moderateScale(8),
    paddingVertical: moderateScale(12),
    fontSize: moderateScale(16),
    fontFamily: "Poppins400",
    color: Colors.Dark300,
  },
  secondDrowpdwon: {
    flexDirection: "row",
    gap: Spacing.x2,
    alignItems: "center",
    justifyContent: "center",
  },
  Amount: {
    gap: Spacing.x1,
    flex: 2,
  },
  Currency: {
    flex: 1,
    gap: Spacing.x1,
  },
  containerupload: {
    gap: Spacing.x4,
  },
  uploadBox: {
    borderWidth: moderateScale(1),
    borderColor: Colors.Neutral300,
    borderRadius: Spacing.x3,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: moderateScale(25),
    backgroundColor: Colors.Neutral0,
    borderStyle: "dashed",
  },
  btn: {
    borderRadius: Spacing.x2,
    padding: moderateScale(12),
    borderWidth: 0,
  },
  file: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: moderateScale(5),
  },

  fileName: {
    fontSize: 13,
    color: Colors.Primary300,
    fontFamily: "Poppins-Medium",
    lineHeight: moderateScale(18),
  },

  delete: {
    color: Colors.Danger700,
    fontSize: moderateScale(13),
    lineHeight: moderateScale(18),
  },
  fileList: {
  marginTop: 8,
  gap: 8,
},

});
export default styles