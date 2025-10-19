import ScreenWrapper from "@/components/templates/ScreenWrapper";
import Text from "@/components/atoms/Text";
import { Link, router } from "expo-router";
import Button from "@/components/atoms/Button";
import { Platform, View, ImageBackground } from "react-native";
import { useState } from "react";
import useAutoLogin from "@/hooks/useAutoLogin";
import * as Linking from "expo-linking";
import Toast from "react-native-toast-message";
import useBiometricLogin from "@/hooks/useBiometricLogin";
import OnboardinStepper from "@/components/molecules/OnboardinStepper";
import { useSelector } from "react-redux";
import { RootState } from "@/redux";
import Image1 from "@/assets/images/unsplash_1.png";
import Image2 from "@/assets/images/unsplash_2.png";
import Image3 from "@/assets/images/unsplash_3.png";

import styles from "./styles";
import SkipBtn from "@/components/molecules/SkipBtn";

export default function OnBoarding() {
  useAutoLogin();
  const { isBiometricSupported, runBiometric } = useBiometricLogin();
  const token = useSelector((state: RootState) => state.auth.token);
  const [Step, setStep] = useState<number>(0);

  const url = Linking.useURL();
  const urlData = url ? Linking.parse(url) : null;

  if (urlData?.queryParams?.payment === "success") {
    Toast.show({
      type: "success",
      text1: "Registeration Successful! Please Login",
    });
    router.replace("/auth/login");
  }

  if (urlData?.queryParams?.payment_quotation === "success") {
    Toast.show({
      type: "success",
      text1: "Quotation Payment Successful!",
    });
  }

  if (urlData?.queryParams?.payment_renewal === "success") {
    Toast.show({
      type: "success",
      text1: "Card Renewal Successful!",
    });
  }
  const OnboardingTxt = [
    {
      step: 0,
      txt: "SNAP YOUR RECEIPT,\r\nGET INSTANT CASHBACK\r\nREWARDS",
      desc: "Turn every purchase into an opportunity. Simply snap a photo of your receipt and get real cashback directly into your Wallet.",
      title: "Continue",
      bkgimage: Image1,
      onPress: () => {
        setStep(Step + 1);
      },
    },
    {
      step: 1,
      txt: "UNLOCK REWARDS\r\nWITH EXCLUSIVE\r\nMEMBERSHIP TIERS",
      desc: "Your spending power, elevated. Unlock exclusive benefits and higher cashback rates with our membership tiers. The more you spend, the more rewards you earn.",
      title: "Continue",
      bkgimage: Image2,
      onPress: () => {
        setStep(Step + 1);
      },
    },
    {
      step: 2,
      txt: "PAY FOR YOUR FLIGHTS\r\nUSING YOUR CASHBACK\r\nBALANCE",
      desc: "Use your accumulated cashback balance to settle quotations, pay for services, and book your next trip right within the app.",
      title: "Login",
      bkgimage: Image3,
      onPress: () => {
        router.push("/auth/login");
      },
    },
  ];

  return (
    <ImageBackground
      source={OnboardingTxt[Step]?.bkgimage}
      style={styles.background}
    >
      <View style={styles.overlay}>
        <ScreenWrapper
          customContainerStyle={styles.customContainerStyle}
          customStyle={styles.container}
        >
          <SkipBtn />
          <OnboardinStepper step={Step} totalSteps={3} setStep={setStep} />
          <View>
            <Text
              color="TextColor"
              fontSize={40}
              lineHeight={60}
              fontWeight={600}
              fontFamily="BigShoulders_600SemiBold"
            >
              {OnboardingTxt[Step]?.txt}
            </Text>
            <Text
              style={styles.content}
              fontSize={16}
              lineHeight={24}
              color="TextColor"
              fontFamily="Poppins300"
              fontWeight={300}
            >
              {OnboardingTxt[Step]?.desc}
            </Text>
          </View>
          <View style={styles.MainauthBtnsContainer}>
            <View style={styles.authBtnsContainer}>
              <Button
                buttonCustomStyle={styles.loginBtn}
                color="Primary300"
                lineHeight={19}
                fontSize={16}
                fontFamily="Poppins600"
                disabled={false}
                title={OnboardingTxt[Step]?.title}
                onPress={OnboardingTxt[Step]?.onPress}
              />
              {isBiometricSupported && Step === 2 && (
                <Button
                  IconName={Platform.select({
                    ios: "faceid",
                    android: "fingerprint",
                  })}
                  iconSize={32}
                  onPress={async () => {
                    await runBiometric().then((res) => {
                      if (token) {
                        if (res) {
                          router.replace("/profile");
                        } else {
                          Toast.show({
                            type: "error",
                            text1: "Biometric login failed",
                          });
                        }
                      } else {
                        Toast.show({
                          type: "error",
                          text1: "You need to login first",
                        });
                        router.push("/auth/login");
                      }
                    });
                  }}
                  buttonCustomStyle={styles.facebtn}
                />
              )}
            </View>
          </View>
        </ScreenWrapper>
      </View>
    </ImageBackground>
  );
}
