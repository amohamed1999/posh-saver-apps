import { View } from "react-native";
import Text from "@/components/atoms/Text";
import GlobalStyles from "@/constants/GlobalStyles";
import dayjs from "dayjs";
import Status from "@/components/atoms/StatusChip";
import styles from "./styles";

function WalletTransactionCard({
  service,
  quotationId,
  date,
  amount,
  currency,
  isActive,
  used,
  remaining,
  type,
}: {
  service: string;
  quotationId: string;
  date?: string;
  amount?: number;
  currency?: string;
  isActive?: boolean;
  used?: number;
  remaining?: number;
  type?: string;
}) {
  return (
    <View style={styles.cardContainer}>
      <View style={GlobalStyles.rowJustifyBetween}>
        <Text
          color="Secondary600"
          fontFamily="Poppins600"
          fontSize={14}
          lineHeight={21}
        >
          {quotationId}
        </Text>
      </View>
      <View style={GlobalStyles.rowJustifyBetween}>
        <Text
          color="Dark300"
          fontWeight="400"
          fontFamily="Poppins400"
          lineHeight={21}
        >
          General
        </Text>
        <Text
          fontWeight="400"
          lineHeight={18}
          color="Dark300"
          fontFamily="Poppins400"
          fontSize={12}
        >
          {dayjs(date).format("DD/MM/YYYY")}
        </Text>
      </View>
      <View style={GlobalStyles.rowJustifyBetween}>
        <Text
          fontWeight="400"
          fontFamily="Poppins400"
          fontSize={14}
          lineHeight={21}
          color="Dark300"
        >
          Amount:{" "}
          <Text
            fontWeight="400"
            fontFamily="Poppins400"
            fontSize={14}
            lineHeight={21}
            color="Dark100"
          >
            {amount} {currency}
          </Text>
        </Text>

        <Status
          state={isActive ? "success" : "danger"}
          text={isActive ? "Active" : "Inactive"}
          size="small"
        />
      </View>
    </View>
  );
}
export default WalletTransactionCard;
