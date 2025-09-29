import Button from "@/components/atoms/Button";
import Colors from "@/constants/Colors";
import { Linking, View } from "react-native";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import Text from "@/components/atoms/Text";
import { WHATSAPP_LINK } from "@/apis/Domain";
import styles from "./style";

export default function WhatsAppRedirect() {
  return (
    <>
      <View style={styles.header}>
        <PageTitleHeader showSecondaryHeader />
      </View>
      <View style={styles.container}>
        <Text fontSize={24} style={{ width: "80%", textAlign: "center" }}>
          For assistance, please chat with us on WhatsApp
        </Text>

        <Button
          onPress={() => Linking.openURL(WHATSAPP_LINK)}
          backgroundColor={Colors.Dark}
          color="Gold"
          title="Open WhatsApp"
          buttonCustomStyle={styles.btn}
          textCustomStyle={styles.btnText}
        />
      </View>
    </>
  );
}
