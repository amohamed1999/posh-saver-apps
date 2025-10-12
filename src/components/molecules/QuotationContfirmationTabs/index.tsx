import { useMemo } from "react";
import { usePathname, useRouter } from "expo-router";
import { View } from "react-native";
import Button from "@/components/atoms/Button";
import Colors from "@/constants/Colors";
import { useSelector } from "react-redux";
import { RootState } from "@/redux";
import { moderateScale } from "@/constants/Metrics";
import styles from "./styles";

export default function QuotationContfirmationTabs() {
  const router = useRouter();
  const path = usePathname();

  const { confirmation, quotation } = useSelector(
    (state: RootState) => state.app.notificationIndactor
  );

  const pathMap: Record<string, string> = {
    "/profile/quotations": "Quotations",
    "/profile/confirmations": "Confirmations",
  };

  const buttons = ["Quotations", "Confirmations"];

  const activeButton = useMemo(() => pathMap[path], [path]);

  const handlePress = (title: "Quotations" | "Confirmations") => {
    if (title === "Confirmations") {
      router.push("/profile/confirmations");
    }
    if (title === "Quotations") {
      router.push("/profile/quotations");
    }
  };

  return (
    <View style={styles.tabContainer}>
      {buttons.map((button) => (
        <View style={styles.btnContainer} key={button}>
          <Button
            onPress={() =>
              handlePress(button as "Quotations" | "Confirmations")
            }
            title={button}
            fontFamily="Poppins400"
            lineHeight={21}
            fontSize={14}
            isFullWidth
            btnHeight={null}
            backgroundColor="transparent"
            color={activeButton === button ? "White" : "Primary300"}
            borderColor="transparent"
            buttonCustomStyle={
              activeButton === button ? styles.btnCustomStyle : {}
            }
          />
          <View
            style={{
              position: "absolute",
              right: moderateScale(20),
              width: moderateScale(10),
              height: moderateScale(10),
              borderRadius: moderateScale(10),
              backgroundColor:
                (confirmation && button === "Confirmations") ||
                (quotation && button === "Quotations")
                  ? Colors.Green
                  : "transparent",
            }}
          />
        </View>
      ))}
    </View>
  );
}
