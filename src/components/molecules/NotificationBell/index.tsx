import { SimpleLineIcons } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";
import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";

export default function NotificationBell() {
  const onGoToNotifications = () => {
    console.log("NOTIFICATIONS");
  };

  return (
    <TouchableOpacity onPress={onGoToNotifications}>
      <SimpleLineIcons
        name="bell"
        color={Colors.White}
        size={moderateScale(21)}
      />
    </TouchableOpacity>
  );
}
