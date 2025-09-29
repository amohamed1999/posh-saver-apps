import { useCallback, useState } from "react";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import { useGetCustomersQuery } from "@/apis/services/customers";
import { useFocusEffect, useRouter } from "expo-router";
import { GeneralQuotationGetReq } from "@/apis/types/generalQuotations";
import { RefreshControl, ScrollView } from "react-native";
import QuotationCardView from "@/components/molecules/QuotationCardView";
import { useGetGeneralQuotationsQuery } from "@/apis/services/generalQuotations";
import QuotationContfirmationTabs from "@/components/molecules/QuotationContfirmationTabs";
import { setNotificationIndactor } from "@/redux/appReducer";
import { useDispatch } from "react-redux";
import { useUpdateUnreadNotiIndicatorsMutation } from "@/apis/services/notifications";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";

export default function Confirmations() {
  const dispatch = useDispatch();
  const router = useRouter();

  const [refreshing, setRefreshing] = useState(false);

  const [updateNotificationIndactor] = useUpdateUnreadNotiIndicatorsMutation();

  const { data: userData } = useGetCustomersQuery({ page_size: 1 });

  const { data: quotations, refetch } = useGetGeneralQuotationsQuery(
    {
      is_confirmed: true,
      page_size: 20,
      customer_id: String(userData?.results[0].id) || "",
    },
    { skip: !userData?.results?.[0]?.id }
  );

  const handleTouchableNavigation = (data: GeneralQuotationGetReq) => {
    router.push({
      pathname: "/profile/confirmations/[confirmationId]",
      params: { confirmationId: data.id, title: "Details" },
    });
  };

  const onRefresh = () => {
    setRefreshing(true);
    refetch().finally(() => {
      setRefreshing(false);
    });
  };

  useFocusEffect(
    useCallback(() => {
      onRefresh();
      updateNotificationIndactor({ confirmation: false })
        .unwrap()
        .then(() => {
          dispatch(setNotificationIndactor({ confirmation: false }));
        });
    }, [])
  );

  return (
    <ScreenWrapper>
      <PageTitleHeader />
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <QuotationContfirmationTabs />
        {quotations?.results.map((data, index) => {
          const quotationTypes = [
            data.accomodation_quotations.length > 0
              ? "Accommodation"
              : undefined,
            data.flight_quotations.length > 0 ? "Flight" : undefined,
            data.quotations.length > 0 ? "General" : undefined,
          ].filter((filter) => typeof filter !== "undefined");
          return (
            <QuotationCardView
              quotationId={data.quotation_id}
              service={String(quotationTypes)}
              date={data.created_on}
              key={data?.id}
              onPress={() => {
                handleTouchableNavigation(data);
              }}
              data={data}
              isLastChild={index === (quotations?.results?.length || 0) - 1}
            />
          );
        })}
      </ScrollView>
    </ScreenWrapper>
  );
}
