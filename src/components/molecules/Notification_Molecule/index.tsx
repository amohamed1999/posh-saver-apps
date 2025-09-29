import { TouchableOpacity, View } from "react-native";
import Text from "@/components/atoms/Text";
import Moment from "moment";
import Icon from "@/components/atoms/Icon";
import { PushNotificationType } from "@/apis/types/notifications";
import { useRouter } from "expo-router";
import notificationRedirectionPath from "@/constants/notificationRedirectionPath";
import styles from "./styles";

Moment.locale("en");
export default function NotifData({
  title,
  description,
  time,
  notification_type,
  targetId,
}: {
  title?: string;
  description?: string;
  time?: string;
  date?: string;
  notification_type: PushNotificationType;
  targetId: number;
}) {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => {
        if (notification_type)
          router.push(notificationRedirectionPath[notification_type](targetId));
      }}
    >
      <View style={styles.Imgcontainer}>
        <Icon
          name={
            notification_type === "offer"
              ? "tag"
              : notification_type === "quotation"
                ? "quotations"
                : notification_type === "confirmation"
                  ? "verify"
                  : "sound"
          }
          size={24}
          color="white"
        />
      </View>
      <View style={styles.notificationDetails}>
        <View style={styles.notifTime}>
          <Text
            fontSize={12}
            fontWeight={500}
            lineHeight={18}
            color="Natural100"
          >
            {title}
          </Text>
          <Text fontSize={10} fontWeight={400} lineHeight={18} color="Gold">
            {time}
          </Text>
        </View>
        <Text fontSize={10} fontWeight={400} lineHeight={18} color="Neutral400">
          {description}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
