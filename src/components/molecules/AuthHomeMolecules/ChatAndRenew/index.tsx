import { TouchableOpacity, View } from "react-native";
import {
  useGetCustomersQuery,
  useRenewCustomerCardMutation,
} from "@/apis/services/customers";
import { useState, useEffect } from "react";
import { Link } from "expo-router";
import Icon from "@/components/atoms/Icon";
import Text from "@/components/atoms/Text";
import HandleErrors from "@/utils/handleErrors";
import dayjs from "dayjs";
import styles from "./styles";

export default function ChatAndRenew() {
  const { data: userData } = useGetCustomersQuery({ page_size: 1 });
  const [renewCard] = useRenewCustomerCardMutation();
  const cardId = userData?.results?.[0]?.cards?.[0]?.id;
  const expiryDate = userData?.results?.[0]?.cards[0]?.expiry_date;
  const [PaymentLink, setPaymentLink] = useState<string>("");

  useEffect(() => {
    if (cardId) {
      renewCard({ card_id: String(cardId) })
        .unwrap()
        .then((res) => {
          if (res?.payment_link) {
            setPaymentLink(res.payment_link);
          }
        })
        .catch(HandleErrors);
    }
  }, [cardId]);
  return (
    <View style={styles.container}>
      {expiryDate && dayjs().isAfter(dayjs(expiryDate)) && PaymentLink && (
        <Link
          target="_blank"
          href={`/profile/quotations/payment-webview/?payment_link=${encodeURIComponent(
            String(PaymentLink)
          )}`}
          asChild
        >
          <TouchableOpacity style={styles.btn}>
            <Icon name="renew" size={24} color="DarkText" />
            <Text
              fontSize={16}
              fontWeight="400"
              lineHeight={24}
              color="DarkText"
            >
              Renew
            </Text>
          </TouchableOpacity>
        </Link>
      )}
    </View>
  );
}
