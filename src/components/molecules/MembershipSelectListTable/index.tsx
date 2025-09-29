import { FlatList, View } from "react-native";
import Img from "@/components/atoms/Image";
import { useState, useEffect } from "react";
import {
  useGetGeneralBenefitsQuery,
  useGetMembershipTypesQuery,
} from "@/apis/services/memberships";
import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";
import { useGetCurrenciesQuery } from "@/apis/services/currency";
import { useDispatch, useSelector } from "react-redux";
import { setMembershipId } from "@/redux/appReducer";
import { useRouter } from "expo-router";
import { RootState } from "@/redux";
import receipt from "@/assets/images/receipt-disscount.png";
import CurrenciesTabs from "../CurrenciesTabs";
import styles from "./styles";

export default function MembershipSelectListTable({
  idx,
  id,
}: {
  idx: string | string[];
  id?: number;
}) {
  const dispatch = useDispatch();
  const [activePage, setActivePage] = useState(Number(idx));
  const TargetCurrency = useSelector((state: RootState) => state.app.currency);

  const router = useRouter();
  const { data: membershipTypesData } = useGetMembershipTypesQuery({
    page_size: 10,
  });
  const { data: generalBenefits } = useGetGeneralBenefitsQuery();
  const { data: currenciesData } = useGetCurrenciesQuery();

  const buttonTitles = membershipTypesData?.results.map(
    (item) => item.annual_fees
  );
  const membershipCurrencies = membershipTypesData?.results.map(
    (item) => item.currency
  );
  const filteredData =
    membershipTypesData?.results?.filter((item) => item.id === id) ?? [];

  const memberShipIds = membershipTypesData?.results.map((item) => item.id);
  useEffect(() => {
    setActivePage(Number(idx));
  }, [idx]);
  return (
    <View style={styles.container}>
      <CurrenciesTabs currenciesData={currenciesData} />

      <Img
        source={filteredData[0]?.template_image}
        style={styles.membershipImage}
      />
      <Text
        style={styles.goldenText}
        fontSize={18}
        fontWeight={600}
        lineHeight={27}
        fontFamily="playfair600"
        color="White"
      >
        Top features
      </Text>
      <FlatList
        contentContainerStyle={styles.generalBenefitsList}
        data={generalBenefits}
        renderItem={({ item: generalBenefit, index }) => {
          if (!generalBenefit.is_visible) return null;
          return (
            <View
              key={`generalBenefit${index}`}
              style={styles.generalBenefitsItemContainer}
            >
              <View style={styles.benefitNameContainer}>
                <Img source={receipt} style={styles.receipt} />

                <Text
                  fontSize={12}
                  fontWeight={500}
                  lineHeight={18}
                  color="White"
                  style={{ flex: 1 }}
                >
                  {generalBenefit.name}
                </Text>
              </View>
              <View style={styles.BenefitsView}>
                {generalBenefit.general_conditions
                  ?.filter((cond) => cond.is_visible)
                  .map((generalCondition) => {
                    const BenefitVal = membershipTypesData?.results?.[
                      activePage
                    ]?.benefits
                      ?.find(
                        (benefitItem) =>
                          benefitItem?.general_benefit ===
                            generalCondition.general_benefit ||
                          benefitItem.benefit === generalBenefit.name
                      )
                      ?.conditions?.find(
                        (conditionItem) =>
                          conditionItem?.general_condition ===
                            generalCondition.id ||
                          conditionItem.condition === generalCondition.name
                      )?.discount;

                    return (
                      <View
                        key={`generalBenefit${generalCondition.name}`}
                        style={styles.conditionRow}
                      >
                        <Text
                          fontSize={12}
                          fontWeight={400}
                          lineHeight={18}
                          color="Neutral400"
                        >
                          {generalCondition.name}
                        </Text>
                        <Text
                          fontSize={14}
                          fontWeight={400}
                          lineHeight={21}
                          color="BrandBlueLight"
                        >
                          {BenefitVal
                            ? Number(BenefitVal) === 100
                              ? "Complimentary"
                              : `${parseFloat(String(BenefitVal))}%`
                            : "-"}
                        </Text>
                      </View>
                    );
                  })}
              </View>
            </View>
          );
        }}
      />
      <Button
        onPress={() => {
          dispatch(setMembershipId(memberShipIds?.[activePage] ?? 0));
          router.push("/auth/register");
        }}
        buttonCustomStyle={styles.subscribeBtn}
        lineHeight={24}
        fontSize={16}
        title={
          !currenciesData || !membershipTypesData
            ? "-"
            : `Subscribe - ${new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: TargetCurrency ?? "GBP",
              }).format(
                (buttonTitles?.[activePage] &&
                  membershipCurrencies &&
                  /* eslint-disable-next-line no-unsafe-optional-chaining */
                  buttonTitles?.[activePage] *
                    /* eslint-disable-next-line no-unsafe-optional-chaining */
                    (currenciesData as any)?.[
                      membershipCurrencies?.[activePage]
                    ]?.[TargetCurrency]) ??
                  0
              )}`
        }
      />
    </View>
  );
}
