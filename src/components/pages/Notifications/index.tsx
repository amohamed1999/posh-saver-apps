import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import Text from "@/components/atoms/Text";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import NotifData from "@/components/molecules/Notification_Molecule";
import {
  View,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import moment from "moment";
import { useGetNotificationsQuery } from "@/apis/services/notifications";
import Colors from "@/constants/Colors";
import styles from "./styles";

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
        <View style={styles.filter}>
          {filters.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={
                activeFilter === index
                  ? styles.active_FilterItem
                  : styles.filterItem
              }
              onPress={() => {
                setPage(1);
                setActiveFilter(index);
              }}
            >
              <Text fontSize={14} fontWeight="light" color="Neutral400">
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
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
              <View
                style={{ marginHorizontal: 2, marginVertical: 16 }}
                key={index}
              >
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
        />
      </View>
    </ScreenWrapper>
  );
}
