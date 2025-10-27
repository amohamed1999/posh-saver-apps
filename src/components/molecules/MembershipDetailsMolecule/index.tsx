import { View, ImageBackground, TouchableOpacity } from "react-native";
import Text from "@/components/atoms/Text";
import { styles } from "./styles";
import Button from "@/components/atoms/Button";
import Colors from "@/constants/Colors";
import { router, useLocalSearchParams } from "expo-router";
import { Membership } from "@/apis/types/memberships";
import backgound from "@/assets/images/backbround.png";
import RenderHTML from "react-native-render-html";

export default function MembershipDetailsMolecule() {
  const { membershipDataJson } = useLocalSearchParams();
  const membershipData: Membership = JSON.parse(membershipDataJson as string);
  return (
    <>
      <ImageBackground
        source={
          membershipData?.website_image
            ? { uri: membershipData?.website_image }
            : backgound
        }
        style={styles.image}
        imageStyle={{ borderRadius: 16 }}
      >
        <View style={styles.overlay}>
          <Text
            color="Neutral0"
            fontSize={28}
            lineHeight={42}
            fontFamily="BigShoulders_600SemiBold"
            style={styles.title}
          >
            {membershipData?.name} Membership
          </Text>
        </View>
      </ImageBackground>
      <View style={styles.parent}>
        <View style={styles.content}>
          <View style={styles.row}>
            <Text
              fontFamily="Poppins600"
              fontSize={16}
              lineHeight={24}
              color="Dark100"
            >
              Subscription Fee
            </Text>
            <Text
              fontFamily="BigShoulders_600SemiBold"
              fontSize={34}
              lineHeight={51}
              color="Secondary600"
            >
              £ {membershipData?.price}
            </Text>
          </View>

          <RenderHTML
            source={{ html: membershipData?.website_benefits ?? "" }}
          />

          <Button
            title="Join Now"
            fontFamily="Poppins600"
            fontSize={16}
            color="Neutral0"
            buttonCustomStyle={styles.button}
            borderColor={Colors.Secondary400}
            IconName="open-outline"
            textCustomStyle={styles.space}
            onPress={() => {
              router.push("/auth/register");
            }}
          />
        </View>
      </View>
    </>
  );
}
