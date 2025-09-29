import { useDispatch, useSelector } from "react-redux";
import { FlatList, View } from "react-native";
import Button from "@/components/atoms/Button";
import { setCurrency } from "@/redux/appReducer";
import Colors from "@/constants/Colors";
import { Currencies } from "@/apis/types/currency";
import { RootState } from "@/redux";
import styles from "./styles";

export default function CurrenciesTabs({
  currenciesData,
}: {
  currenciesData?: Currencies;
}) {
  const dispatch = useDispatch();
  const currency = useSelector((state: RootState) => state.app.currency);

  return (
    <View style={styles.currenciesContainer}>
      <FlatList
        horizontal
        data={
          currenciesData
            ? Object.keys(currenciesData).map((item) => ({
                label: item,
                value: item,
              }))
            : []
        }
        renderItem={({ item }) => (
          <Button
            onPress={() => {
              dispatch(setCurrency(item.value));
            }}
            title={item.label}
            backgroundColor={
              currency === item.label ? Colors.Gold : "transparent"
            }
            color={currency === item.label ? "White" : "Gold"}
            borderColor="transparent"
            lineHeight={17.58}
            fontSize={15}
            buttonCustomStyle={styles.currencyButton}
          />
        )}
        keyExtractor={(item, index) => `currencyButton-${index}`}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.btnsContentContainer}
        style={styles.btnsContainer}
        snapToAlignment="start"
        decelerationRate="fast"
      />
    </View>
  );
}
