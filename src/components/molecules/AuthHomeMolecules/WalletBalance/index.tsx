import { memo, useState } from "react";
import Text from "@/components/atoms/Text";
import { TouchableOpacity, View } from "react-native";
import BottomSheet from "@/components/organisms/BottomSheet";
import Icon from "@/components/atoms/Icon";
import { useGetCurrenciesQuery } from "@/apis/services/currency";
import { useDispatch } from "react-redux";
import { setCurrency } from "@/redux/appReducer";
import { WalletBalanceProps } from "./types";
import styles from "./styles";

function WalletBalance({ userData, currency }: WalletBalanceProps) {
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
      <Text fontWeight="600" fontSize={14} lineHeight={21} color="Gold">
        Wallet balance
      </Text>

      <Text fontSize={48} lineHeight={60} fontWeight="900">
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
        <Text color="DarkText" fontSize={14} lineHeight={21}>
          {currency}
        </Text>
        <View style={styles.arrow}>
          <Icon name="arrow-left" size={20} />
        </View>
      </TouchableOpacity>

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
                color="Gold"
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
