import { View } from "react-native";
import Text from "@/components/atoms/Text";
import { useGetGeneralQuotationsQuery } from "@/apis/services/generalQuotations";
import { useGetCustomersQuery } from "@/apis/services/customers";
import HomeQuotationCardView from "../HomeQuotationCardView";
import styles from "./styles";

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

  return (
    <View style={styles.container}>
      <Text
        fontSize={16}
        lineHeight={21}
        color="White"
        fontFamily="playfair600"
      >
        Recent Activity
      </Text>
      {quotations?.results.map((item, index) => (
        <HomeQuotationCardView
          quotationId={item.quotation_id}
          key={index}
          data={item}
          hasSeprator={index !== (quotations?.results?.length ?? 0) - 1}
        />
      ))}
    </View>
  );
}
