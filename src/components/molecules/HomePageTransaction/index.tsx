import { View, TouchableOpacity } from "react-native";
import Text from "@/components/atoms/Text";
import GlobalStyles from "@/constants/GlobalStyles";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import Status from "@/components/atoms/StatusChip";
import styles from "./styles";
import { useRouter } from "expo-router";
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
  invociesid,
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
  invociesid: number;
}) {
  const router = useRouter();
  const handleTouchableNavigation = (data: number) => {
    router.push({
      pathname: "/profile/invoices/[invoiceId]",
      params: { invoiceId: data, title: "Details" },
    });
  };

  return (
    <TouchableOpacity
      onPress={() => {
        handleTouchableNavigation(invociesid);
      }}
    >
      <View style={styles.cardContainer}>
        <View style={styles.rowContainer}>
          <Text color="Dark100" fontFamily="Poppins600" fontSize={16}>
            {amount}
          </Text>
          <Status
            state={isActive ? "success" : "danger"}
            text={isActive ? "Active" : "Inactive"}
            size="large"
          />
        </View>

        <View style={styles.rowContainer}>
          <Text
            fontFamily="Poppins400"
            fontSize={12}
            lineHeight={18}
            color="Secondary600"
          >
            {dayjs().fromNow()}
          </Text>
          <Text
            fontFamily="Poppins400"
            fontSize={12}
            lineHeight={18}
            color="Dark200"
          >
            {dayjs().format("DD MMM")}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default HomePageTransaction;
