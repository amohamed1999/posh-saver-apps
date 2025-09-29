import { useEffect } from "react";
import { Alert, Linking } from "react-native";
import ImportantVars from "@/constants/ImportantVars";

export default function useCheckingForcedStoreUpdate() {
  const lockUntillUpdateFromStore = () => {
    Alert.alert(
      "An update is required!",
      "Please update to the latest version from store",
      [
        {
          text: "Go To Store",
          onPress: () => Linking.openURL(ImportantVars.androidStoreLink),
        },
      ]
    );
  };

  useEffect(() => {
    if (ImportantVars.forceStoreUpdate) {
      lockUntillUpdateFromStore();
    }
  }, []);
}
