import { View } from "react-native";
import Text from "@/components/atoms/Text";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import OTPTextInput from "react-native-otp-textinput";
import Colors from "@/constants/Colors";
import Button from "@/components/atoms/Button";
import { useRoute } from "@react-navigation/native";
import { Controller, useForm } from "react-hook-form";
import { useCustomerLoginMutation } from "@/apis/services/auth";
import loginHandler from "@/utils/loginHandler";
import HandleErrors from "@/utils/handleErrors";
import PageLogo from "@/components/molecules/PageLogo";
import { useRouter } from "expo-router";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import styles from "./styles";

function OTP() {
  const router = useRouter();
  const route = useRoute<any>();
  const { userLoginEmailOrPhone } = route.params;
  const { control, handleSubmit, formState } = useForm();
  const { isValid, isDirty } = formState;
  const [customerLogin] = useCustomerLoginMutation();

  const onSubmit = (data: any) => {
    const requestData = {
      phone_or_email: userLoginEmailOrPhone,
      otp: data.otp,
    };

    customerLogin(requestData)
      .unwrap()
      .then((tokens: any) => {
        if (tokens) {
          loginHandler({
            token: tokens.access_token,
            refreshToken: tokens.refresh_token,
          });
          router.replace("/profile");
        }
      })
      .catch((err: any) => {
        HandleErrors(err);
      });
  };

  return (
    <ScreenWrapper customStyle={styles.container}>
      <View style={styles.backBtn}>
        <PageTitleHeader showSecondaryHeader />
      </View>

      <View style={styles.TextContainer}>
        <Text
          color="Dark"
          fontSize={34}
          lineHeight={51}
          fontFamily="BigShouldersDisplay_600SemiBold"
        >
          Verify Your
          <Text
            color="Secondary500"
            fontSize={34}
            lineHeight={51}
            fontFamily="BigShouldersDisplay_600SemiBold"
          >
            Email
          </Text>
        </Text>
        <Text fontSize={14} lineHeight={21} color="Dark200">
          we sent code to {userLoginEmailOrPhone}
        </Text>
      </View>

      <Controller
        control={control}
        name="otp"
        rules={{ maxLength: 4, minLength: 4, required: true }}
        render={({ field: { onChange, value, ref } }) => (
          <OTPTextInput
            inputCellLength={1}
            inputCount={4}
            tintColor={Colors.Primary300}
            offTintColor={Colors.Neutral300}
            containerStyle={styles.otpContainer}
            textInputStyle={styles.otpTextInputStyle}
            defaultValue={value}
            ref={(e) => {
              ref(e);
            }}
            handleTextChange={(e) => {
              onChange(e);
            }}
          />
        )}
      />

      <Button
        onPress={handleSubmit(onSubmit)}
        lineHeight={19}
        backgroundColor="#102925"
        title="Verify"
        color={!isValid || !isDirty ? "Dark" : "White"}
        disabled={!isValid || !isDirty}
      />
      <Text
        fontSize={14}
        fontFamily="Poppins300"
        lineHeight={21}
        style={styles.verificationCode}
      >
        Didn’t receive ?
        <Text
          fontSize={14}
          lineHeight={21}
          fontFamily="Poppins600"
          style={styles.resendText}
        >
          {" "}
          Re-send code
        </Text>
      </Text>
    </ScreenWrapper>
  );
}

export default OTP;
