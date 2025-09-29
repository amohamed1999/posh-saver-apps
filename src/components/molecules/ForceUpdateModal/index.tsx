import { Linking, Modal, Platform, TouchableOpacity, View } from "react-native";
import * as Application from "expo-application";
import { useEffect, useState } from "react";
import Text from "@/components/atoms/Text";
import { useGetBackendAppVersionQuery } from "@/apis/services/auth";
import Colors from "@/constants/Colors";

export default function ForceUpdateModal() {
  const { data: backendAppVersion } = useGetBackendAppVersionQuery();
  const [showForceUpdate, setShowForceUpdate] = useState(false);

  useEffect(() => {
    if (!backendAppVersion) return;

    const appVersion = Application.nativeBuildVersion;

    const compareOSVersion = Platform.select({
      ios:
        appVersion !== backendAppVersion.ios_version &&
        !backendAppVersion.open_for_review_ios,
      android:
        appVersion !== backendAppVersion.android_version &&
        !backendAppVersion.open_for_review_android,
    });

    if (compareOSVersion) {
      setShowForceUpdate(true);
    }
  }, [backendAppVersion]);

  const appLink = Platform.select({
    ios: "https://apps.apple.com/pl/app/gto-members/id1667655770",
    android:
      "https://play.google.com/store/apps/details?id=inHouseWorld.GTO.Members",
  });

  return (
    <Modal visible={showForceUpdate}>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "black",
        }}
      >
        <View
          style={{
            backgroundColor: "white",
            width: "90%",
            padding: 20,
            borderRadius: 10,
            alignItems: "center",
            gap: 20,
          }}
        >
          <Text color="Dark" fontFamily="font600" fontSize={24} lineHeight={28}>
            {backendAppVersion?.title}
          </Text>
          <Text
            color="Dark"
            fontFamily="font600"
            fontSize={20}
            lineHeight={24}
            style={{ textAlign: "center" }}
          >
            {backendAppVersion?.message}
          </Text>

          <TouchableOpacity
            onPress={() => Linking.openURL(appLink!)}
            style={{
              backgroundColor: Colors.Gold,
              padding: 10,
              borderRadius: 10,
            }}
          >
            <Text
              color="Dark"
              fontFamily="font600"
              fontSize={20}
              lineHeight={24}
            >
              Update App
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
