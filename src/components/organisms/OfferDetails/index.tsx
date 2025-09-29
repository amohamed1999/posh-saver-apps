import { ActivityIndicator, ScrollView } from "react-native";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import RenderHTML from "react-native-render-html";
import Img from "@/components/atoms/Image";
import Text from "@/components/atoms/Text";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useGetOfferQuery } from "@/apis/services/offers";
import Colors from "@/constants/Colors";
import Button from "@/components/atoms/Button";
import styles from "./styles";

function OfferDetails() {
  const { offerId } = useLocalSearchParams();
  const router = useRouter();

  const { data, isLoading, isFetching } = useGetOfferQuery(offerId as string, {
    skip: !offerId,
  });

  if (isLoading || isFetching) return <ActivityIndicator color={Colors.Gold} />;

  if (!data)
    return (
      <ScreenWrapper
        customStyle={{ justifyContent: "center", alignItems: "center" }}
      >
        <Text fontSize={24}>Sorry, Offer Expired!</Text>
        <Button
          onPress={() => router.replace("/(drawer)/profile/")}
          title="Go To Home"
        />
      </ScreenWrapper>
    );

  return (
    <ScreenWrapper>
      <ScrollView>
        <RenderHTML
          source={{ html: data?.title ?? "" }}
          baseStyle={styles.htmlContainer}
        />
        <Img source={data?.image} style={styles.img} contentFit="contain" />
        <RenderHTML
          source={{ html: data?.text ?? "" }}
          baseStyle={styles.htmlContainer}
        />
        <Text
          color="White"
          fontSize={24}
          fontFamily="font600"
          lineHeight={24}
          style={styles.title}
        >
          Terms & Conditions
        </Text>
        <RenderHTML
          source={{ html: data?.terms_and_conditions ?? "" }}
          baseStyle={styles.htmlContainer}
        />
      </ScrollView>
    </ScreenWrapper>
  );
}

export default OfferDetails;
