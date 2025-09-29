/* eslint-disable @typescript-eslint/no-explicit-any */
import { FlatList, RefreshControl } from "react-native";
import LoadingComponent from "@/components/atoms/LoadingComponent";
import Spacing from "@/constants/Spacing";
import EmptyComponent from "@/components/atoms/EmptyComponent";
import { ListProps } from "./types";

export default function List<T>({
  isLoading,
  isRefreshing,
  onRefresh,
  verticalSpacing,
  emptyText = "EMPTY",
  onLoadMoreData,
  ...otherProps
}: ListProps<T>) {
  const contentContainerStyle = {
    gap: verticalSpacing ? Spacing[verticalSpacing] : 0,
  };

  return (
    <FlatList
      {...otherProps}
      // @ts-ignore
      keyExtractor={(item, index) => (item?.id ? `${item?.id}` : `${index}`)}
      showsHorizontalScrollIndicator
      showsVerticalScrollIndicator={false}
      contentContainerStyle={contentContainerStyle}
      ListFooterComponent={isLoading ? <LoadingComponent /> : null}
      ListEmptyComponent={
        !isLoading ? <EmptyComponent i18nKey={emptyText} /> : null
      }
      onEndReached={onLoadMoreData}
      refreshControl={
        <RefreshControl refreshing={!!isRefreshing} onRefresh={onRefresh} />
      }
      horizontal
      style={{ width: 200 }}
    />
  );
}
