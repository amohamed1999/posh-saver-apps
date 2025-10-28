import Colors from "@/constants/Colors";
import Spacing from "@/constants/Spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  flatListItem: {
    width: "100%",
    position: "relative",
    paddingVertical: Spacing.x4,
    marginEnd: Spacing.x5,
  },
  sliderImage: { width: "100%", height: 175, borderRadius: Spacing.x3 },
  sliderTitle: {
    position: "absolute",
    bottom: 40,
    start: 16,
    fontWeight: 400,
    
  },
  overlay: {
    backgroundColor: "rgba(0,0,0,0.5)",
    width: "100%",
    height: "100%",
    position: "absolute",
    top: 0,
    bottom: 0,
    start: 0,
    end: 0,
  },
  descriptionContainer: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: Colors.Dark,
    top: 0,
    bottom: 0,
    start: 0,
    end: 0,
    padding: Spacing.x2,
    justifyContent: "center",
  },
  overlayHeaderText: {
    color: Colors.Neutral100,
    textAlign: "center",
    marginBottom: Spacing.x4,
  },
  overlayParagraph: {
    textAlign: "center",
  },
});

export default styles;
