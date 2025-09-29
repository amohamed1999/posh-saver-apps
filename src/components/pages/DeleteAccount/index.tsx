import Text from "@/components/atoms/Text";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import { View } from "react-native";
import Button from "@/components/atoms/Button";
import { router } from "expo-router";
import Colors from "@/constants/Colors";
import { useDeleteMyAccountMutation } from "@/apis/services/customers";
import logoutHandler from "@/utils/logoutHandler";
import HandleErrors from "@/utils/handleErrors";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import styles from "./styles";

export default function DeleteAccount() {
  const [deleteMyAccount] = useDeleteMyAccountMutation();

  const handleDeleteAccount = () => {
    deleteMyAccount()
      .unwrap()
      .then(() => logoutHandler())
      .catch(HandleErrors);
  };

  return (
    <ScreenWrapper>
      <PageTitleHeader />
      <View style={styles.container}>
        <Text fontSize={18} style={{ textAlign: "center" }}>
          Are you sure you want to delete your account?
        </Text>
        <Button
          buttonCustomStyle={styles.btnItem}
          title="No, Go Back!"
          onPress={() => router.replace("/")}
        />
      </View>
      <Button
        buttonCustomStyle={styles.btnItem}
        title="Yes I am sure"
        onPress={handleDeleteAccount}
        backgroundColor={Colors.Dark}
        borderColor={Colors.Danger700}
        color="Danger700"
      />
    </ScreenWrapper>
  );
}
