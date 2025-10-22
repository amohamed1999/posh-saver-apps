import { useCallback, useState } from "react";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import { RefreshControl, ScrollView, View } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux";
import { useGetCustomersQuery } from "@/apis/services/customers";
import { useGetGeneralQuotationsQuery } from "@/apis/services/generalQuotations";
import QuotationCardView from "@/components/molecules/QuotationCardView";
import { GeneralQuotationGetReq } from "@/apis/types/generalQuotations";
import QuotationContfirmationTabs from "@/components/molecules/QuotationContfirmationTabs";
import { setNotificationIndactor } from "@/redux/appReducer";
import { useUpdateUnreadNotiIndicatorsMutation } from "@/apis/services/notifications";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import Text from "@/components/atoms/Text";

export default function Quotations() {
  const dispatch = useDispatch();
  const router = useRouter();
  const Token = useSelector((state: RootState) => state.auth.token);
  const [refreshing, setRefreshing] = useState(false);

  const [updateNotificationIndactor] = useUpdateUnreadNotiIndicatorsMutation();

  const { data: userData } = useGetCustomersQuery(
    { page_size: 1 },
    { skip: !Token }
  );

  const { data: quotations, refetch } = useGetGeneralQuotationsQuery(
    {
      is_visible_in_website: true,
      is_confirmed: false,
      page_size: 20,
      customer_id: String(userData?.results[0].id) || "",
    },
    { skip: !userData?.results?.[0]?.id }
  );

  const handleTouchableNavigation = (data: GeneralQuotationGetReq) => {
    router.push({
      pathname: "/profile/quotations/[quotationId]",
      params: { quotationId: data.id, title: "Details" },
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
      updateNotificationIndactor({ quotation: false })
        .unwrap()
        .then(() => {
          dispatch(setNotificationIndactor({ quotation: false }));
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
        {quotations?.results.map((data, idx) => {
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
              key={data.id}
              onPress={() => {
                handleTouchableNavigation(data);
              }}
              data={data}
              isLastChild={idx === (quotations?.results?.length || 0) - 1}
            />
          );
        })}
      </ScrollView>
    </ScreenWrapper>
  );
}
