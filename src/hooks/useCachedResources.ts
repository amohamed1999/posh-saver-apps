import * as Font from "expo-font";
import { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";

import IcoMoon from "@/assets/icomoon/icomoon.ttf";
import font300 from "@/assets/fonts/OpenSans-Regular.ttf";
import font400 from "@/assets/fonts/OpenSans-SemiBold.ttf";
import font500 from "@/assets/fonts/Roboto-Regular.ttf";
import font600 from "@/assets/fonts/Roboto-Medium.ttf";
import playfair400 from "@/assets/fonts/PlayfairDisplay-Regular.ttf";
import playfair600 from "@/assets/fonts/PlayfairDisplay-SemiBold.ttf";

export default function useCachedResources() {
  const [loaded] = Font.useFonts({
    IcoMoon,
    font300,
    font400,
    font500,
    font600,
    playfair400,
    playfair600,
  });

  const loadResourcesAndDataAsync = () => {
    SplashScreen.hideAsync();
  };

  useEffect(() => {
    if (!loaded) return;

    loadResourcesAndDataAsync();
  }, [loaded]);

  return loaded;
}
