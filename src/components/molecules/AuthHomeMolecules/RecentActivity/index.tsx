import { View} from "react-native";
import Text from "@/components/atoms/Text";
import { useGetCustomersQuery } from "@/apis/services/customers";
import HomeQuotationCardView from "../HomeQuotationCardView";
import styles from "./styles";
import { Link, useRouter } from "expo-router";
import HistoryInvoices from "@/components/pages/HistoryInvoices";
export default function RecentActivity() {
  const { data: userData } = useGetCustomersQuery({ page_size: 1 });
 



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

          <View style={{alignSelf:"center"}}>
            <HistoryInvoices isHome={false}/>
          </View>

    </View>
  );
}
