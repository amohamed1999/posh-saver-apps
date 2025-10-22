import { View } from "react-native";
import Text from "@/components/atoms/Text";
import GlobalStyles from "@/constants/GlobalStyles";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import Status from "@/components/atoms/StatusChip";
import styles from "./styles";

dayjs.extend(relativeTime);

function HomePageTransaction({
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
  service?: string;
  quotationId?: string;
  date?: string;
  amount?: string;
  currency?: string;
  isActive?: boolean;
  used?: number;
  remaining?: number;
  type?: string;
}) {
  return (
    <View style={styles.cardContainer}>
        <View style={styles.rowContainer}>
        <Text color="Dark100" fontFamily="Poppins600" fontSize={16}>{amount}</Text>
        <Status
          state={isActive ? "success" : "danger"}
          text={isActive ? "Active" : "Inactive"}
          size="large"
        />
      </View>

      <View style={styles.rowContainer}>
         <Text fontFamily="Poppins400" fontSize={12} lineHeight={18} color="Secondary600">
          {dayjs().fromNow()}
        </Text>
        <Text fontFamily="Poppins400" fontSize={12} lineHeight={18} color="Dark200">
          {dayjs().format("DD MMM")}
        </Text>
      </View>
    </View>
  );
}

export default HomePageTransaction;
