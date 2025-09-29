import Text from "@/components/atoms/Text";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import { RefreshControl, ScrollView, View } from "react-native";
import Button from "@/components/atoms/Button";
import { useState } from "react";
import GlobalStyles from "@/constants/GlobalStyles";
import { useSelector } from "react-redux";
import { RootState } from "@/redux";
import { useGetCustomersQuery } from "@/apis/services/customers";
import WalletTransactionCard from "@/components/molecules/WalletTransactionCard";
import WalletBalance from "@/components/molecules/AuthHomeMolecules/WalletBalance";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import styles from "./styles";

export default function Wallet() {
  const [isActiveTab, setIsActiveTab] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const currency = useSelector((state: RootState) => state.app.currency);

  const buttons = [
    { title: "Active", isActive: isActiveTab },
    { title: "Inactive", isActive: !isActiveTab },
  ];
  const handlePress = (title: string) => {
    setIsActiveTab(title === "Active");
  };

  const Token = useSelector((state: RootState) => state.auth.token);

  const { data: userData, refetch } = useGetCustomersQuery(
    { page_size: 1 },
    { skip: !Token }
  );

  const onRefresh = () => {
    setRefreshing(true);
    refetch().finally(() => {
      setRefreshing(false);
    });
  };

  return (
    <ScreenWrapper>
      <PageTitleHeader />

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.container}>
          {/* Header Text */}
          <WalletBalance userData={userData} currency={currency} />

          <View style={styles.tabContainer}>
            {buttons.map((button) => (
              <Button
                key={button.title}
                onPress={() => handlePress(button.title)}
                title={button.title}
                fontFamily="font400"
                lineHeight={21}
                fontSize={14}
                isFullWidth
                btnHeight={null}
                backgroundColor="transparent"
                color="Dark"
                borderColor="transparent"
                buttonCustomStyle={{
                  ...styles.btnCustomStyle,
                  ...(button.isActive ? styles.activeBtnCustomStyle : {}),
                }}
              />
            ))}
          </View>
          {/* Active & Inactive Balance */}
          <Text
            color="White"
            fontSize={18}
            fontFamily="playfair600"
            lineHeight={20}
          >
            {isActiveTab ? "Active Balance" : "Inactive Balance"}
          </Text>

          <View style={styles.tableContainer}>
            {/* Row Table */}
            {Object.keys(
              (isActiveTab
                ? userData?.results?.[0]?.wallet_types_active
                : userData?.results?.[0]?.wallet_types_inactive) ?? {}
            ).map((data, index) => (
              <View
                style={[
                  GlobalStyles.row,
                  index <
                  Object.keys(
                    (isActiveTab
                      ? userData?.results?.[0]?.wallet_types_active
                      : userData?.results?.[0]?.wallet_types_inactive) ?? {}
                  ).length -
                    1
                    ? styles.bottomBorder
                    : null,
                ]}
                key={Math.random()}
              >
                <View style={[styles.fullSize, styles.innerSpace]}>
                  <Text
                    color="White"
                    fontSize={14}
                    fontFamily="font500"
                    lineHeight={16}
                  >
                    {data
                      ?.split("_")
                      ?.map(
                        (item) =>
                          String(item[0]?.toUpperCase()) +
                          item.slice(1, item.length)
                      )
                      ?.join(" ")}
                  </Text>
                </View>
                <View
                  style={[
                    styles.fullSize,
                    styles.innerSpace,
                    styles.leftBorder,
                  ]}
                >
                  <Text
                    color="White"
                    fontSize={14}
                    fontFamily="font500"
                    lineHeight={16}
                  >
                    {new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: "GBP",
                    }).format(
                      isActiveTab
                        ? userData?.results?.[0]?.wallet_types_active?.[data] ??
                            0
                        : userData?.results?.[0]?.wallet_types_inactive?.[
                            data
                          ] ?? 0
                    )}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          {/* Transactions */}
          <Text
            color="White"
            fontSize={16}
            fontFamily="playfair600"
            lineHeight={24}
            fontWeight="600"
          >
            Transactions
          </Text>

          {userData?.results?.[0].wallet_history?.map((history) => {
            return (
              <WalletTransactionCard
                quotationId={history.general_quotation_id}
                service={history.service}
                key={
                  history.date +
                  String(history.amount) +
                  history.child_quotation_id
                }
                date={history?.date ?? undefined}
                amount={history.amount_remaining + history.amount_used}
                used={history.amount_used}
                remaining={history.amount_remaining}
                currency={history.curency}
                isActive={history.is_active}
                type={history.amount_type_name}
              />
            );
          })}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}
