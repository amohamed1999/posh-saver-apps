import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import Text from "@/components/atoms/Text";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import NotifData from "@/components/molecules/Notification_MoleculePosh";
import {
  View,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  Image,
} from "react-native";
import moment from "moment";
import { useGetNotificationsQuery } from "@/apis/services/notifications";
import Colors from "@/constants/Colors";
import styles from "./styles";
import Icon from "@/components/atoms/Icon";
import { moderateScale } from "@/constants/Metrics";

export default function Notifications() {
  const filters = ["All", "Offer", "Quotation", "Confirmation"];
  const [page, setPage] = useState(1);
  const [activeFilter, setActiveFilter] = useState(0);
  const {
    data: notifications,
    isLoading,
    isFetching,
  } = useGetNotificationsQuery({
    page,
    page_size: 10,
    notification_type:
      filters[activeFilter] === "All"
        ? undefined
        : filters[activeFilter]?.toLowerCase(),
  });

  const onRefresh = () => {
    setPage(1);
  };

  useFocusEffect(
    useCallback(() => {
      setPage(1);
      setActiveFilter(0);
    }, [])
  );
  return (
    <ScreenWrapper>
      <PageTitleHeader showSecondaryHeader />
      <View style={styles.scrolllview}>
        <FlatList
          refreshControl={
            <RefreshControl
              refreshing={page === 1 && isLoading}
              onRefresh={onRefresh}
            />
          }
          data={notifications?.results}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item, index }) => {
            return (
              <View style={styles.container} key={index}>
                <NotifData
                  title={item.title}
                  description={item.description}
                  time={
                    moment(item?.date).isSame(moment(), "day")
                      ? moment(item.date).fromNow()
                      : moment(item.date).format("MMM DD")
                  }
                  notification_type={item.body?.notification_type}
                  targetId={item.body?.id}
                />
              </View>
            );
          }}
          onEndReached={() => {
            if (!isFetching && !isLoading && notifications?.next) {
              setPage((prev) => prev + 1);
            }
          }}
          contentContainerStyle={{
            paddingBottom: 25,
          }}
          ListFooterComponent={
            isLoading || isFetching ? (
              <ActivityIndicator color={Colors.Gold} />
            ) : null
          }
          ListEmptyComponent={
            !isLoading ? (
              <View style={styles.containerIcon}>
                <View>
                  <Image
                    source={require("@/assets/images/notifi.png")}
                    width={moderateScale(190)}
                    height={moderateScale(220)}
                    resizeMode="contain"
                  />
                </View>

                <View style={styles.content}>
                  <Text
                    fontSize={28}
                    lineHeight={42}
                    fontFamily="BigShouldersDisplay_600SemiBold"
                    color="Dark100"
                  >
                    All Caught Up!
                  </Text>
                  <Text
                    fontSize={14}
                    lineHeight={21}
                    fontFamily="Poppins400"
                    color="Dark300"
                    style={styles.desc}
                  >
                    You have no new notifications. We'll let you know when your
                    cashback is processed or your booking is updated.
                  </Text>
                </View>
              </View>
            ) : null
          }
        />
      </View>
    </ScreenWrapper>
  );
}
