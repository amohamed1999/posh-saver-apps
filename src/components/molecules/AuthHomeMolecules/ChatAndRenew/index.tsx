import { TouchableOpacity, View } from "react-native";
import {
  useGetCustomersQuery,
  useRenewCustomerCardMutation,
} from "@/apis/services/customers";
import { useState, useEffect } from "react";
import { Link } from "expo-router";
import Icon from "@/components/atoms/IconOld";
import Text from "@/components/atoms/Text";
import HandleErrors from "@/utils/handleErrors";
import dayjs from "dayjs";
import styles from "./styles";
import Button from "@/components/atoms/Button";
import { moderateScale } from "@/constants/Metrics";
import { useRouter } from "expo-router";

export default function ChatAndRenew() {
  const router = useRouter();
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
      <Button
        title="Upload New Invoice"
        color="Neutral0"
        IconName="renew"
        iconSize={24}
        fontFamily="Poppins600"
        fontSize={moderateScale(16)}
        textCustomStyle={styles.textCustomStyle}
        onPress={() =>
          router.push({
            pathname: "/profile/invoices/uploadYourInvoice",
            params: { title: "Upload Your Invoice" },
          })
        }
      />
    </View>
  );
}
