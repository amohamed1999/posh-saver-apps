/* eslint-disable @typescript-eslint/no-explicit-any */
import Spacing from "@/constants/Spacing";
import { TranslationKeyEnum } from "@/types/TranslationKeyEnum";
import { FlatListProps } from "react-native";

export interface ListProps<T = any>
  extends Pick<
    FlatListProps<T>,
    "data" | "ListHeaderComponent" | "renderItem"
  > {
  data: ArrayLike<T>;
  isLoading?: boolean;
  isRefreshing?: boolean;
  onRefresh?: () => void;
  verticalSpacing?: keyof typeof Spacing;
  emptyText?: TranslationKeyEnum;
  onLoadMoreData?: () => void;
}
