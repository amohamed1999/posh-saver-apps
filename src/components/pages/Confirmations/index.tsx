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
        {{
          results: [
            {
              id: 1,
              quotation_id: "QT-2025-0001",
              created_on: "2025-10-10T12:00:00Z",
              currency: "USD",
              agent: {
                id: 101,
                name: "Ahmed Zayed",
                email: "ahmed.zayed@example.com",
                phone: "+201234567890",
                username: "ahmedzayed",
                first_name: "Ahmed",
                last_name: "Zayed",
                is_new: false,
                is_active: true,
                is_staff: true,
                // ✅ الإضافات المطلوبة من TypeScript:
                role: "admin" as "admin", // أو "admin" لو النظام بيدعم أدوار متعددة
                last_read_message: "2025-10-10T09:00:00Z",
                unread_count: 0,
              },
              customer: {
                id: 501,
                first_name: "Mazhar",
                last_name: "Mohamed",
                email: "mazhar@example.com",
                phone_number: "+201112223334",
              },
              country: {
                id: 62,
                name: "Egypt",
                code: "EG",
              },
              membership_name: "Gold Member",

              accomodation_quotations: [
                {
                  id: 1,
                  name: "Rixos Sharm El Sheikh",
                  check_in_date: "2025-10-10",
                  check_out_date: "2025-10-13",
                  city_name: "Sharm El Sheikh",
                  total_price: 450,
                  room_type: "Deluxe Sea View",
                  guests: 2,
                },
              ],

              flight_quotations: [
                {
                  id: 1,
                  airline: "Turkish Airlines",
                  total_price: 380,
                  routes: [
                    {
                      id: 1,
                      departure_city_name_new: "Cairo",
                      arrival_city_name_new: "Istanbul",
                      departure_time: "2025-10-10T09:30:00Z",
                      arrival_time: "2025-10-10T12:30:00Z",
                    },
                  ],
                },
              ],

              quotations: [
                {
                  id: 1,
                  quotation_type_name: "General Package",
                  description: "Includes flights and hotel stay for 3 nights.",
                },
              ],

              payment_gateway: "stripe",
              is_confirmed: true,
              is_visible_in_website: true,
              is_paid: true,
              payment_method: "credit_card",
              total: 830,
              status: "approved",
              payment_attachments: [
                {
                  id: 10,
                  file: "https://example.com/payment_receipt.pdf",
                  quotation: 1,
                },
              ],
              refund_attachments: [],
              is_approved: true,
              refund_proof_for_client: "",
              payment_or_confirmation_has_deducted_from_wallet: false,
            },
          ],
        }?.results.map((data, index) => {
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
