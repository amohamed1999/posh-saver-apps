import { View } from "react-native";
import Text from "@/components/atoms/Text";
import { useGetGeneralQuotationsQuery } from "@/apis/services/generalQuotations";
import { useGetCustomersQuery } from "@/apis/services/customers";
import HomeQuotationCardView from "../HomeQuotationCardView";
import styles from "./styles";
import HomePageTransaction from "../../HomePageTransaction";
import { Link, useRouter } from "expo-router";

export default function RecentActivity() {
  const { data: userData } = useGetCustomersQuery({ page_size: 1 });
  const { data: quotations } = useGetGeneralQuotationsQuery(
    {
      is_confirmed: true,
      page_size: 20,
      customer_id: String(userData?.results[0].id) || "",
    },
    { skip: !userData?.results?.[0]?.id }
  );

  if (!quotations?.results.length) return null;

  const router = useRouter();

  const handleTouchableNavigation = () => {
    router.push({
      pathname: "/invoicesHistory",
      params: { title: "Invoices History" },
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.RecentInvoices}>
        <Text
          fontSize={16}
          lineHeight={24}
          color="Dark100"
          fontFamily="Poppins600"
        >
          Recent Invoices
        </Text>
        <Text
          fontSize={14}
          lineHeight={21}
          color="Secondary600"
          fontFamily="Poppins600"
          style={styles.see}
          onPress={handleTouchableNavigation}
        >
          See all
        </Text>
      </View>
      <HomePageTransaction />
    </View>
  );
}
