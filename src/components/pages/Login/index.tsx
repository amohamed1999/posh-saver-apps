import Text from "@/components/atoms/Text";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import { useNavigation, Link, router } from "expo-router";
import { View } from "react-native";
import Button from "@/components/atoms/Button";
import { useSendOtpToCustomerMutation } from "@/apis/services/auth";
import { useForm } from "react-hook-form";
import HandleErrors from "@/utils/handleErrors";
import { isValidPhoneNumber } from "react-phone-number-input";
import ControllableInput from "@/components/molecules/ControllableInput";
import Colors from "@/constants/Colors";
import styles from "./styles";

export default function LoginPage() {
  const navigation = useNavigation<any>();
  const { control, handleSubmit, formState } = useForm();
  const { isValid, isDirty } = formState;
  const [sendOtpToCustomer] = useSendOtpToCustomerMutation();

  const onSubmit = (data: any) => {
    sendOtpToCustomer({
      phone_or_email: String(data.emailOrPhone).split(" ").join(""),
    })
      .unwrap()
      .then(() => {
        navigation.navigate("otp", {
          userLoginEmailOrPhone: data.emailOrPhone,
        });
      })
      .catch((err: any) => {
        HandleErrors(err);
      });
  };
  return (
    <ScreenWrapper customStyle={styles.container}>
      <View style={styles.loginContainer}>
        <View style={styles.titleContainer}>
          <Text
            color="Dark"
            fontSize={34}
            lineHeight={51}
            fontFamily="BigShoulders_600SemiBold"
          >
            Login to{" "}
            <Text
              color="Secondary500"
              fontSize={34}
              lineHeight={51}
              fontFamily="BigShoulders_600SemiBold"
            >
              Posh Saver
            </Text>
          </Text>
          <Text
            fontSize={14}
            lineHeight={21}
            style={styles.pageTitle}
            color="Dark200"
            fontFamily="Poppins300"
          >
            Enter your email to get started.
          </Text>
        </View>

        <ControllableInput
          customContainerStyle={styles.inputContainer}
          name="emailOrPhone"
          control={control}
          placeholder="Enter Your Email"
          placeholderTextColor={Colors.Dark300}
          isPlaceholderDotsHidden
          suffix={null}
          prefix={null}
          rules={{
            validate: (value) => {
              if (!Number.isNaN(Number(String(value).split(" ").join("")))) {
                return !isValidPhoneNumber(String(value).split(" ").join(""))
                  ? "Invalid phone number"
                  : true;
              }
              // eslint-disable-next-line no-control-regex
              return /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/.test(
                value
              )
                ? true
                : "Invalid Email";
            },
          }}
        />
        <Button
          onPress={handleSubmit(onSubmit)}
          lineHeight={19}
          i18nKey="Send OTP"
          disabled={!isValid || !isDirty}
        />

        <View style={styles.continue}>
          <Text
            fontSize={14}
            lineHeight={21}
            style={styles.pageTitle}
            color="Dark200"
            fontFamily="Poppins300"
          >
            Don't have an account?{" "}
          </Text>
          <Link href="/auth/register" asChild>
            <Text
              fontSize={14}
              lineHeight={21}
              fontFamily="Poppins600"
              color="Dark200"
            >
              Create Now
            </Text>
          </Link>
        </View>
      </View>
    </ScreenWrapper>
  );
}
