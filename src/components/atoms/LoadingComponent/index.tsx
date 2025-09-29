import { ActivityIndicator } from "react-native";
import Colors from "@/constants/Colors";

export default function LoadingComponent() {
  return <ActivityIndicator size="small" color={Colors.DarkGray} />;
}
