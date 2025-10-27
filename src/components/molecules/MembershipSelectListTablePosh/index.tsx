import { View, ImageBackground, TouchableOpacity } from "react-native";
import Text from "@/components/atoms/Text";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "./styles";
import Button from "@/components/atoms/Button";
import Colors from "@/constants/Colors";
import { router } from "expo-router";
export default function PlatinumCard() {
  return (
    <>
      <ImageBackground
        source={require("@/assets/images/backbround.png")}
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
            Platinum Membership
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
              £5000
            </Text>
          </View>

          <Text
            fontFamily="Poppins600"
            fontSize={16}
            lineHeight={24}
            color="Dark100"
          >
            Credit Benefit 25%
          </Text>
          <Text
            fontFamily="Poppins400"
            fontSize={14}
            lineHeight={21}
            color="Dark300"
          >
            of all eligible purchases credited to your Posh Saver Wallet
          </Text>

          <Text
            fontFamily="Poppins600"
            fontSize={16}
            lineHeight={24}
            color="Dark100"
          >
            Maximum Annual Credit
          </Text>
          <Text
            fontFamily="Poppins400"
            fontSize={14}
            lineHeight={21}
            color="Dark300"
          >
            Up to {""}
            <Text
              fontFamily="Poppins600"
              fontSize={14}
              lineHeight={24}
              color="Dark100"
            >
              £25,000
            </Text>
          </Text>

          <Text
            fontFamily="Poppins600"
            fontSize={16}
            lineHeight={24}
            color="Dark100"
          >
            Redemption Access
          </Text>
          <Text
            fontFamily="Poppins400"
            fontSize={14}
            lineHeight={21}
            color="Dark300"
          >
            Full access to all listed redemption categories
          </Text>

          <Text
            fontFamily="Poppins600"
            fontSize={16}
            lineHeight={24}
            color="Dark100"
          >
            Redemption Value
          </Text>
          <Text
            fontFamily="Poppins400"
            fontSize={14}
            lineHeight={21}
            color="Dark300"
          >
            You may redeem up to 25% of the item or service’s value using your
            wallet balance.
          </Text>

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
