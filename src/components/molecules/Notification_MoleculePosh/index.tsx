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
          color="black"
        />
      </View>
      <View style={styles.notificationDetails}>
        <View style={styles.notifTime}>
          <Text
            fontSize={14}
            fontFamily="Poppins600"
            lineHeight={21}
            color="Dark100"
          >
            {title}
          </Text>
          <View style={{ marginLeft: 2 }}>
            <View style={styles.ball}></View>
          </View>
        </View>
        <Text
          fontSize={12}
          fontFamily="Poppins400"
          lineHeight={18}
          color="Dark200"
        >
          {description}
        </Text>
        <View style={styles.time}>
          <Text
            fontSize={12}
            fontFamily="Poppins400"
            lineHeight={18}
            color="Secondary600"
          >
            {time}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
