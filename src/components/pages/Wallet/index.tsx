import Text from "@/components/atoms/Text";
import { RefreshControl, ScrollView, View } from "react-native";
import Button from "@/components/atoms/Button";
import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux";
import { useGetCustomersQuery } from "@/apis/services/customers";
import WalletTransactionCard from "@/components/molecules/WalletTransactionCardPosh";
import WalletBalance from "@/components/molecules/AuthHomeMolecules/WalletBalance";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import styles from "./styles";
import { LinearGradient } from "expo-linear-gradient";
import { moderateScale } from "@/constants/Metrics";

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
    <ScrollView
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header Text */}
      <LinearGradient
        colors={["#102925", "#388F81", "#FFFFFF"]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={styles.headerGradient}
      >
        <PageTitleHeader customContainerStyle={styles.headerContainer} />
        <WalletBalance
          userData={userData}
          currency={currency}
          isWallet={true}
        />
      </LinearGradient>

      <View style={styles.container}>
        <View style={styles.tabContainer}>
          {buttons.map((button) => (
            <Button
              key={button.title}
              onPress={() => handlePress(button.title)}
              title={button.title}
              fontFamily="Poppins400"
              lineHeight={21}
              fontSize={14}
              isFullWidth
              btnHeight={null}
              backgroundColor="transparent"
              color={button.isActive ? "Neutral0" : "Dark200"}
              borderColor="transparent"
              buttonCustomStyle={{
                ...styles.btnCustomStyle,
                ...(button.isActive ? styles.activeBtnCustomStyle : {}),
              }}
            />
          ))}
        </View>

        {/* Transactions */}
        <Text
          color="Dark100"
          fontSize={16}
          fontFamily="Poppins600"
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
  );
}
