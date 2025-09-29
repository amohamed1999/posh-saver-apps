import { RefreshControl, View } from "react-native";
import { useGetCustomersQuery } from "@/apis/services/customers";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux";
import { useGetOffersQuery } from "@/apis/services/offers";
import { useEffect, useState } from "react";
import ScrollViewWithoutBar from "@/components/templates/ScrollViewWithoutBar";
import { useGetUnreadNotiIndicatorsQuery } from "@/apis/services/notifications";
import { setNotificationIndactor } from "@/redux/appReducer";
import WalletBalance from "@/components/molecules/AuthHomeMolecules/WalletBalance";
import ChatAndRenew from "@/components/molecules/AuthHomeMolecules/ChatAndRenew";
import RecentActivity from "@/components/molecules/AuthHomeMolecules/RecentActivity";
import OffersSectionSlider from "@/components/molecules/AuthHomeMolecules/OffersSectionSlider";
import LOGO from "@/assets/images/logo.png";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import styles from "./style";

export default function AuthHome() {
  const dispatch = useDispatch();
  const { data: unreadNotiIndicators } = useGetUnreadNotiIndicatorsQuery();
  const { data: userData, refetch } = useGetCustomersQuery({ page_size: 1 });
  const currency = useSelector((state: RootState) => state.app.currency);
  const [refreshing, setRefreshing] = useState(false);

  const [currentPage] = useState(1);

  const { data: offers } = useGetOffersQuery({
    page: currentPage,
    page_size: 10,
  });

  const onRefresh = () => {
    setRefreshing(true);
    refetch().finally(() => {
      setRefreshing(false);
    });
  };

  useEffect(() => {
    if (unreadNotiIndicators) {
      dispatch(setNotificationIndactor(unreadNotiIndicators));
    }
  }, [unreadNotiIndicators]);

  return (
    <>
      <View style={styles.headerStyle}>
        <PageTitleHeader />
      </View>
      <ScrollViewWithoutBar
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <OffersSectionSlider
          linkTitle="Offers"
          data={
            offers?.results.length
              ? offers?.results
              : [
                  {
                    id: 0,
                    slug: "",
                    text: "",
                    terms_and_conditions: "",
                    title: "",
                    image: LOGO,
                  },
                ]
          }
        />
        <View style={styles.screenWrapper}>
          <WalletBalance userData={userData} currency={currency} />
          <ChatAndRenew />
        </View>
        <RecentActivity />
      </ScrollViewWithoutBar>
    </>
  );
}
