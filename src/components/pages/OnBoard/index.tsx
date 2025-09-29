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
      txt: "Get Exclusive Discounts on Your Bookings! ",
      desc: "Save up to 50% on hotels, flights, and more with our exclusive discounts. Share your booking details, and we’ll handle the rest!",
      title: "Continue",
      bkgimage: Image1,
      onPress: () => {
        setStep(Step + 1);
      },
    },
    {
      step: 1,
      txt: "Travel Smarter, Save More, Explore Better ",
      desc: "Discover exclusive discounts, earn Kudos Points, and unlock unforgettable experiences with GTO.",
      title: "Continue",
      bkgimage: Image2,
      onPress: () => {
        setStep(Step + 1);
      },
    },
    {
      step: 2,
      txt: "Upgrade Your Travels, Unlock Premium Perks",
      desc: "Upgrade to GTO Premium for exclusive deals, priority support, and advanced travel features.",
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
        <ScreenWrapper customStyle={styles.container}>
          <OnboardinStepper step={Step} totalSteps={3} setStep={setStep} />
          <View>
            <Text
              color="White"
              fontSize={34}
              lineHeight={51}
              fontFamily="playfair600"
              style={styles.TitleTxt}
            >
              {OnboardingTxt[Step]?.txt}
            </Text>
            <Text
              fontSize={16}
              lineHeight={24}
              color="Neutral100"
              fontWeight={300}
            >
              {OnboardingTxt[Step]?.desc}
            </Text>
          </View>
          <View style={styles.MainauthBtnsContainer}>
            <View style={styles.authBtnsContainer}>
              <Button
                buttonCustomStyle={styles.loginBtn}
                lineHeight={19}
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
                />
              )}
            </View>
            {Step === 2 && (
              <View style={styles.continue}>
                <Link href="/(drawer)">
                  <Text fontSize={14} color="Neutral100" lineHeight={21}>
                    Continue as a guest{" "}
                  </Text>
                </Link>
              </View>
            )}
          </View>
        </ScreenWrapper>
      </View>
    </ImageBackground>
  );
}
