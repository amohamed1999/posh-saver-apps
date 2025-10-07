import {
  useFonts,
  Poppins_300Light,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";
import {
  BigShouldersDisplay_400Regular,
  BigShouldersDisplay_500Medium,
  BigShouldersDisplay_600SemiBold,
  BigShouldersDisplay_700Bold,
} from "@expo-google-fonts/big-shoulders-display";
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
  const [loaded] = useFonts({
    IcoMoon,
    Poppins300: Poppins_300Light,
    Poppins400: Poppins_400Regular,
    Poppins500: Poppins_500Medium,
    Poppins600: Poppins_600SemiBold,
    Poppins700: Poppins_700Bold,
    BigShouldersDisplay_400Regular,
    BigShouldersDisplay_500Medium,
    BigShouldersDisplay_600SemiBold,
    BigShouldersDisplay_700Bold,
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
