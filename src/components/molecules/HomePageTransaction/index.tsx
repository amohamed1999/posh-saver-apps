import { View, TouchableOpacity } from "react-native";
import Text from "@/components/atoms/Text";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import Status from "@/components/atoms/StatusChip";
import styles from "./styles";
import { useRouter } from "expo-router";
dayjs.extend(relativeTime);
type InvoiceStatus = "pending" | "approved" | "rejected";

function HomePageTransaction({
  amount,
  invociesid,
  status,
  date,
}: {
  amount?: string;
  isActive?: boolean;
  invociesid: number;
  status: InvoiceStatus;
  date: string;
}) {
  const router = useRouter();
  const handleTouchableNavigation = (data: number) => {
    router.push({
      pathname: "/profile/invoices/[invoiceId]",
      params: { invoiceId: data, title: "Details"},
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
            state={
              status === "pending"
                ? "pending"
                : status === "approved"
                  ? "success"
                  : "danger"
            }
            text={status?.toUpperCase()}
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
            {dayjs(date).fromNow()}
          </Text>
          <Text
            fontFamily="Poppins400"
            fontSize={12}
            lineHeight={18}
            color="Dark200"
          >
            {dayjs(date).format("DD MMM")}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default HomePageTransaction;
