import SnackbarComponent from "@/components/molecules/SnackbarComponent";
import Colors from "@/constants/Colors";
import useCachedResources from "@/hooks/useCachedResources";
import store from "@/redux";
import { DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import ReactNativeModal from "react-native-modal";
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Provider } from "react-redux";
import ConditionalStorybookHOC from "@/components/templates/ConditionalStorybookHOC";
import "react-native-reanimated";
import getMainScreenOptions from "@/utils/getMainScreenOptions";
import { NativeStackNavigationOptions } from "@react-navigation/native-stack";
import useCheckNewUpdates from "@/hooks/useCheckNewUpdate";
import ForceUpdateModal from "@/components/molecules/ForceUpdateModal";
import { StatusBar } from "react-native";
import { usePathname } from "expo-router";

// Prevent the splash screen from auto-hiding before asset loading is complete in case of not storybook.
if (process.env.EXPO_PUBLIC_STORYBOOK_ENABLED !== "true") {
  SplashScreen.preventAutoHideAsync();
}

function RootLayout() {
  const path = usePathname();
  const insets = useSafeAreaInsets();
  const loaded = useCachedResources();
  useCheckNewUpdates();

  if (!loaded) {
    return null;
  }
  const selectedTheme = DefaultTheme;
  selectedTheme.colors.background = Colors.Neutral100;

  return (
    <Provider store={store}>
      <SafeAreaProvider
        style={{
          paddingTop: insets.top,
          backgroundColor:
            path === "/auth" || path === "/profile/my-wallet"
              ? Colors.Primary300
              : Colors.Neutral100,
        }}
      >
        <ThemeProvider value={selectedTheme}>
          <StatusBar barStyle="dark-content" />
          <Stack
            screenOptions={({ route, navigation }) => ({
              ...(getMainScreenOptions({
                route,
                navigation,
              }) as NativeStackNavigationOptions),
              headerShown: false,
            })}
          />

          {/* GENERAL MODALS */}
          <SnackbarComponent />
          <ReactNativeModal>
            <SnackbarComponent />
          </ReactNativeModal>
          <ForceUpdateModal />
        </ThemeProvider>
      </SafeAreaProvider>
    </Provider>
  );
}

export default ConditionalStorybookHOC(RootLayout);
