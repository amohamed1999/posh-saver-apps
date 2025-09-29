import React from "react";
import { View } from "react-native";
import useCachedResources from "../src/hooks/useCachedResources";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import store from "../src/redux";

export default function StorybookWrapper({ children }) {
  const loaded = useCachedResources();

  if (!loaded) return null;

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <View
          style={{ alignItems: "center", justifyContent: "center", flex: 1 }}
        >
          {children}
        </View>
      </SafeAreaProvider>
    </Provider>
  );
}
