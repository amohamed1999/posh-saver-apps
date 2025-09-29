import { useRef } from "react";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import { useLocalSearchParams, useRouter } from "expo-router";
import { WebView, WebViewNavigation } from "react-native-webview";
import Text from "@/components/atoms/Text";
import HandleErrors from "@/utils/handleErrors";
import showSuccessMsg from "@/utils/showSuccessMsg";
import styles from "./styles";

export default function PaymentWebView() {
  const ref = useRef<WebView>(null);
  const router = useRouter();
  const { payment_link, quotation_id } = useLocalSearchParams();

  if (!payment_link) {
    return (
      <ScreenWrapper>
        <Text>No payment link provided</Text>
      </ScreenWrapper>
    );
  }

  const onNavigationChange = (newNavState: WebViewNavigation) => {
    const params = new URLSearchParams(newNavState.url.split("?")[1]);

    if (params.get("paymentStatus") === "CANCELLED") {
      HandleErrors({ message: "Quotation payment cancelled!" });
      router.replace("/(drawer)/profile/quotations");
      const redirectTo = `window.location = '${payment_link}'`;
      ref.current?.injectJavaScript(redirectTo);
    } else if (params.get("payment_quotation") === "success") {
      router.replace(`/(drawer)/profile/quotations/${quotation_id}`);
      showSuccessMsg({ msg: "Quotation payment successful!" });
      const redirectTo = `window.location = '${payment_link}'`;
      ref.current?.injectJavaScript(redirectTo);
    } else if (newNavState.url.split("?")[1] === "payment_renewal=success") {
      router.replace(`/(drawer)/profile`);
      const redirectTo = `window.location = '${payment_link}'`;
      ref.current?.injectJavaScript(redirectTo);
    }
  };

  return (
    <ScreenWrapper>
      <WebView
        ref={ref}
        source={{ uri: payment_link as string }}
        style={styles.webviewContainer}
        mixedContentMode="always"
        onNavigationStateChange={onNavigationChange}
        onError={(syntheticEvent) => {
          const { nativeEvent } = syntheticEvent;
          console.error("WebView error: ", nativeEvent);
          HandleErrors({ message: "Something went wrong" });
          router.replace("/(drawer)/profile/quotations");
        }}
      />
    </ScreenWrapper>
  );
}
