import { ActivityIndicator, View , FlatList } from "react-native";
import Text from "@/components/atoms/Text";
import styles from "./styles";
import { useRouter } from "expo-router";
import { useGetInvoicesQuery } from "@/apis/services/invoice";
import Colors from "@/constants/Colors";
import HomePageTransaction from "../../HomePageTransaction";
export default function RecentActivity() {

   const {
      data: historyInvoices,
      isLoading,
      isError,
    } = useGetInvoicesQuery();
  
  
    if (isLoading) {
      return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color={Colors.Primary300} />
        </View>
      );
    }
  
    if (isError) {
      return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Text color="Danger700" fontFamily="Poppins500">
            Error loading invoices ⚠️
          </Text>
        </View>
      );
    }


  const router = useRouter();
  const handleTouchableNavigation = () => {
    router.push({
      pathname: "/profile/invoices",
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


        <FlatList
          data={historyInvoices?.results || []}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ marginBottom: 10 }}
          renderItem={({ item }) => {
            return (
              <>
                <HomePageTransaction
                  amount={item.amount}
                  invociesid={item.id}
                  status={item.status}
                  date={item.created_at}
                />
              </>
            );
          }}
        />


    </View>
  );
}
