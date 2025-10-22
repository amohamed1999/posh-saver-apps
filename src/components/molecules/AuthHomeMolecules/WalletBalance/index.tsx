import { memo, useState } from "react";
import Text from "@/components/atoms/Text";
import { TouchableOpacity, View } from "react-native";
import BottomSheet from "@/components/organisms/BottomSheet";
import Icon from "@/components/atoms/Icon";
import { useGetCurrenciesQuery } from "@/apis/services/currency";
import { useDispatch } from "react-redux";
import { setCurrency } from "@/redux/appReducer";
import { WalletBalanceProps } from "./types";
import { Pressable } from "react-native";
import styles from "./styles";

function WalletBalance({
  userData,
  currency,
  isWallet = false,
}: WalletBalanceProps) {
  const dispatch = useDispatch();
  const { data: currenciesData } = useGetCurrenciesQuery();
  const [isBottomSheetVisible, setIsBottomSheetVisible] = useState(false);

  const data = currenciesData
    ? Object.keys(currenciesData).map((item) => ({
        label: item,
        value: item,
      }))
    : [];

  return (
    <View style={styles.walletContainer}>
      {isWallet ? (
        <>
          <View
            style={isWallet ? styles.walletcontentRow : styles.walletcontent}
          >
            <Text
              fontSize={14}
              lineHeight={21}
              color={isWallet ? "Neutral0" : "Dark300"}
              fontFamily="Poppins400"
            >
              Available balance
            </Text>

            <Text
              fontSize={48}
              lineHeight={60}
              fontFamily="BigShoulders_600SemiBold"
              color={isWallet ? "Neutral0" : "Primary300"}
            >
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency,
              }).format(
                userData?.results?.[0]?.wallet_currencies_active?.[
                  currency.toLowerCase()
                ] ?? 0
              )}
            </Text>

            <TouchableOpacity
              onPress={() => setIsBottomSheetVisible(true)}
              style={styles.currencyToggleBtn}
            >
              <Text
                color="Primary300"
                fontSize={14}
                lineHeight={21}
                fontFamily="Poppins400"
              >
                {currency}
              </Text>
              <View style={styles.arrow}>
                <Icon name="arrow-left" size={20} />
              </View>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <>
          <View
            style={isWallet ? styles.walletcontentRow : styles.walletcontent}
          >
            <Text
              fontSize={14}
              lineHeight={21}
              color={isWallet ? "Neutral0" : "Dark300"}
              fontFamily="Poppins400"
            >
              Available balance
            </Text>

            <TouchableOpacity
              onPress={() => setIsBottomSheetVisible(true)}
              style={styles.currencyToggleBtn}
            >
              <Text
                color="Primary300"
                fontSize={14}
                lineHeight={21}
                fontFamily="Poppins400"
              >
                {currency}
              </Text>
              <View style={styles.arrow}>
                <Icon name="arrow-left" size={20} />
              </View>
            </TouchableOpacity>
          </View>

          <Text
            fontSize={48}
            lineHeight={60}
            fontFamily="BigShoulders_600SemiBold"
            color={isWallet ? "Neutral0" : "Primary300"}
          >
            {new Intl.NumberFormat("en-US", {
              style: "currency",
              currency,
            }).format(
              userData?.results?.[0]?.wallet_currencies_active?.[
                currency.toLowerCase()
              ] ?? 0
            )}
          </Text>
        </>
      )}

      <BottomSheet
        isVisible={isBottomSheetVisible}
        setVisible={setIsBottomSheetVisible}
        isCloseButtonHidden
        draggable
      >
        <View style={styles.bottomSheetItemsContainer}>
          {data.map((item) => (
            <TouchableOpacity
              key={item.label}
              onPress={() => {
                dispatch(setCurrency(item.value));
                setIsBottomSheetVisible(false);
              }}
              style={[
                styles.currencyItemBtn,
                item.value === currency && styles.slectedCurrency,
              ]}
            >
              <Text
                color="Primary300"
                fontSize={20}
                lineHeight={24}
                style={item.value === currency && styles.slectedCurrency}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </BottomSheet>
    </View>
  );
}

export default memo(WalletBalance);
