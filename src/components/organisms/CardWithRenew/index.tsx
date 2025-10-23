import Text from "@/components/atoms/Text";
import CustomCreditCard from "@/components/molecules/CustomCreditCard";
import { View } from "react-native";
import {
  useGetCustomersQuery,
  useRenewCustomerCardMutation,
} from "@/apis/services/customers";
import dayjs from "dayjs";
import * as Linking from "expo-linking";
import Button from "@/components/atoms/Button";
import HandleErrors from "@/utils/handleErrors";
import Colors from "@/constants/Colors";
import { memo } from "react";
import styles from "./style";
import { LinearGradient } from "expo-linear-gradient";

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
      <View style={styles.cardView}>
        <CustomCreditCard
          letterType={
            userData?.results?.[0]?.cards[0]?.membership?.letters_type
          }
          bgColor={userData?.results?.[0]?.cards[0]?.membership?.template_color}
          bgImage={userData?.results?.[0]?.cards[0]?.membership?.template_image}
          textColor1={
            userData?.results?.[0]?.cards[0]?.membership?.template_text_color_1
          }
          textColor2={
            userData?.results?.[0]?.cards[0]?.membership?.template_text_color_2
          }
          shadowColor={
            userData?.results?.[0]?.cards[0]?.membership?.template_shadow_color
          }
          shadowWidth={Number(
            userData?.results?.[0]?.cards[0]?.membership?.template_shadow_width
          )}
          cardHolder={`${userData?.results?.[0]?.first_name} ${userData?.results?.[0]?.last_name}`}
          expiaryDate={dayjs(
            userData?.results?.[0]?.cards[0]?.expiry_date
          ).format("MM/YY")}
          firstFourNums={userData?.results?.[0]?.cards[0]?.card_number.slice(
            0,
            4
          )}
          secondFourNums={userData?.results?.[0]?.cards[0]?.card_number.slice(
            4,
            -8
          )}
          thirdFourNums={userData?.results?.[0]?.cards[0]?.card_number.slice(
            -8,
            -4
          )}
          fourthFourNums={userData?.results?.[0]?.cards[0]?.card_number.slice(
            -4
          )}
        />
      </View>
      <View style={styles.cardDetailsContainer}>
        <View>
          <Text
            fontSize={16}
            lineHeight={24}
            fontWeight={600}
            color="White"
            style={styles.cardTitle}
          >
            {userData?.results[0]?.cards[0]?.membership?.name}
          </Text>
          {userData?.results?.[0]?.cards[0]?.expiry_date &&
            !dayjs().isAfter(
              dayjs(userData?.results?.[0]?.cards[0]?.expiry_date)
            ) && (
              <Text
                fontSize={10}
                lineHeight={18}
                fontWeight={400}
                color="Neutral400"
                style={styles.cardTitle}
              >
                Renews on{" "}
                {dayjs(userData?.results?.[0]?.cards[0]?.expiry_date).format(
                  "DD/MM/YYYY"
                )}
              </Text>
            )}
        </View>
        {userData?.results?.[0]?.cards[0]?.expiry_date &&
          dayjs().isAfter(
            dayjs(userData?.results?.[0]?.cards[0]?.expiry_date)
          ) && (
            <Button
              onPress={handleRenewCard}
              backgroundColor={Colors.Dark}
              color="Gold"
              title="Renew"
              lineHeight={18}
              buttonCustomStyle={styles.renewBtn}
              textCustomStyle={styles.renewBtnText}
            />
          )}
      </View>
    </LinearGradient>
  );
}

export default memo(CardWithRenew);
