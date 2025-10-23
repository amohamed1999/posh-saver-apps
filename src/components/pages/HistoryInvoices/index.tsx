import { useGetInvoiceByStatusQuery } from "@/apis/services/invoice";
import Text from "@/components/atoms/Text";
import { View, ActivityIndicator, FlatList } from "react-native";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import HomePageTransaction from "@/components/molecules/HomePageTransaction";
import Colors from "@/constants/Colors";

interface show {
  isHome: boolean;
}

function HistoryInvoices({ isHome = true }: show) {
  const {
    data: historyInvoices,
    isLoading,
    isError,
  } = useGetInvoiceByStatusQuery();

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

  return (
    <>
      {isHome && <PageTitleHeader showSecondaryHeader />}
      <ScreenWrapper>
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
                />
              </>
            );
          }}
        />
      </ScreenWrapper>
    </>
  );
}

export default HistoryInvoices;
