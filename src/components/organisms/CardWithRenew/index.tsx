import Text from "@/components/atoms/Text";
import { View } from "react-native";
import {
  useGetCustomersQuery,
  useRenewCustomerCardMutation,
} from "@/apis/services/customers";
import dayjs from "dayjs";
import * as Linking from "expo-linking";
import HandleErrors from "@/utils/handleErrors";
import Colors from "@/constants/Colors";
import { memo } from "react";
import styles from "./style";
import { LinearGradient } from "expo-linear-gradient";
import Icon from "@/components/atoms/Icon";

function CardWithRenew() {
  const { data: userData } = useGetCustomersQuery({ page_size: 1 });

  const [renewCard] = useRenewCustomerCardMutation();

  const handleRenewCard = () => {
    const cardId = userData?.results?.[0]?.cards?.[0]?.id;
    if (cardId)
      renewCard({
        card_id: String(cardId),
      })
        .unwrap()
        .then((res) => {
          if (res?.payment_link) Linking.openURL(res.payment_link);
        })
        .catch(HandleErrors);
  };

  return (
    <LinearGradient
      colors={["#000000", "#666666"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.cardInfoContainer}
    >
      <View style={styles.cardDetailsContainer}>
        <View>
          <Text
            fontSize={18}
            fontFamily="Poppins700"
            lineHeight={24}
            fontWeight={700}
            color="Neutral0"
          >
            {userData?.results[0]?.cards[0]?.membership?.name} Membership
          </Text>
          {userData?.results?.[0]?.cards[0]?.expiry_date &&
            !dayjs().isAfter(
              dayjs(userData?.results?.[0]?.cards[0]?.expiry_date)
            ) && (
              <Text
                fontSize={10}
                lineHeight={18}
                fontWeight={400}
                fontFamily="Poppins400"
                color="Neutral0"
              >
                Renews on{" "}
                {dayjs(userData?.results?.[0]?.cards[0]?.expiry_date).format(
                  "DD/MM/YYYY"
                )}
              </Text>
            )}
        </View>
      </View>
      <View>
        <Icon name="edit" size={24} color={Colors.Neutral0} />
      </View>
    </LinearGradient>
  );
}

export default memo(CardWithRenew);
