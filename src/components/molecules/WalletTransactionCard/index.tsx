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
        <Text color="Gold">{quotationId}</Text>
        <Text fontWeight="400" fontSize={14} lineHeight={16}>
          {dayjs(date).format("DD/MM/YYYY")}
        </Text>
      </View>
      <View style={GlobalStyles.rowJustifyBetween}>
        <Text
          color="White"
          fontWeight="400"
          fontFamily="font400"
          lineHeight={16}
        >
          {service}
        </Text>
        <Text fontWeight="400" lineHeight={16}>
          {type}
        </Text>
      </View>
      <View style={GlobalStyles.rowJustifyBetween}>
        <Text fontWeight="400" lineHeight={16}>
          Amount: {amount} {currency}
        </Text>

        <Status
          state={isActive ? "success" : "danger"}
          text={isActive ? "Active" : "Inactive"}
          size="small"
        />
      </View>
      <View style={GlobalStyles.rowJustifyBetween}>
        <Text fontWeight="400" lineHeight={16}>
          Remaining: {remaining}
        </Text>
        <Text fontWeight="400" lineHeight={16}>
          Used: {used}
        </Text>
      </View>
    </View>
  );
}

export default WalletTransactionCard;
