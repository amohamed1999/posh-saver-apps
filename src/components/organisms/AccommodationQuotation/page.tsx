import dayjs from "dayjs";
import { View, ScrollView } from "react-native";
import GlobalStyles from "@/constants/GlobalStyles";
import { usePathname } from "expo-router";
import Text from "@/components/atoms/Text";
import CollapsibleView from "@/components/molecules/CollapseMoleculePosh";
import styles from "./styles";
import { AccommodationQuotation } from "../../../apis/types/accommodationQuotation";

function AccommodationQuotationView({
  data,
}: {
  data: AccommodationQuotation;
}) {
  const current_path = usePathname();

  const CurrencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: data.currency ?? "GBP",
  });

  const sortedParams = data?.parameters?.length
    ? // eslint-disable-next-line no-unsafe-optional-chaining
      [...data?.parameters].sort((a: any, b: any) => a.order - b.order)
    : [];

  return (
    <View>
      <View style={styles.viewContainer}>
        <CollapsibleView title={data?.name}>
          <ScrollView style={styles.passengerContainer}>
            <View style={styles.passengerInfo}>
              <View style={GlobalStyles.rowJustifyBetween}>
                <Text
                  fontWeight="400"
                  fontSize={12}
                  lineHeight={18}
                  color="Neutral400"
                >
                  City{" "}
                </Text>
                <Text
                  fontWeight="600"
                  fontSize={14}
                  lineHeight={21}
                  color="BrandBlueLight"
                >
                  {data?.city_name} {data?.country_name}
                </Text>
              </View>
              <View style={GlobalStyles.rowJustifyBetween}>
                <Text
                  fontWeight="400"
                  fontSize={12}
                  lineHeight={18}
                  color="Neutral400"
                >
                  Check-in Date
                </Text>
                <Text
                  fontWeight="600"
                  fontSize={14}
                  lineHeight={21}
                  color="BrandBlueLight"
                >
                  {dayjs(data?.check_in_date).format("DD/MM/YY")}
                </Text>
              </View>
              <View style={GlobalStyles.rowJustifyBetween}>
                <Text
                  fontWeight="400"
                  fontSize={12}
                  lineHeight={18}
                  color="Neutral400"
                >
                  Check-out Date
                </Text>
                <Text
                  fontWeight="600"
                  fontSize={14}
                  lineHeight={21}
                  color="BrandBlueLight"
                >
                  {dayjs(data?.check_out_date).format("DD/MM/YY")}
                </Text>
              </View>
              <View style={GlobalStyles.rowJustifyBetween}>
                <Text
                  fontWeight="400"
                  fontSize={12}
                  lineHeight={18}
                  color="Neutral400"
                >
                  Rating
                </Text>
                <Text
                  fontWeight="600"
                  fontSize={14}
                  lineHeight={21}
                  color="BrandBlueLight"
                >
                  {data?.rating} Stars
                </Text>
              </View>
              <View style={GlobalStyles.rowJustifyBetween}>
                <Text
                  fontWeight="400"
                  fontSize={12}
                  lineHeight={18}
                  color="Neutral400"
                >
                  Board Type
                </Text>
                <Text
                  fontWeight="600"
                  fontSize={14}
                  lineHeight={21}
                  color="BrandBlueLight"
                >
                  {data?.board_type}
                </Text>
              </View>
              <View style={GlobalStyles.rowJustifyBetween}>
                <Text
                  fontWeight="400"
                  fontSize={12}
                  lineHeight={18}
                  color="Neutral400"
                >
                  Address
                </Text>
                <Text
                  fontWeight="600"
                  fontSize={14}
                  lineHeight={21}
                  color="BrandBlueLight"
                  style={{ flexShrink: 1 }}
                >
                  {data?.address}
                </Text>
              </View>
              {sortedParams?.map((param) => (
                <View style={GlobalStyles.rowJustifyBetween} key={param?.name}>
                  <Text
                    fontWeight="400"
                    fontSize={12}
                    lineHeight={18}
                    color="Neutral400"
                  >
                    {param?.name}
                  </Text>
                  <Text
                    fontWeight="600"
                    fontSize={14}
                    lineHeight={21}
                    color="BrandBlueLight"
                  >
                    {param?.value}
                  </Text>
                </View>
              ))}
            </View>
          </ScrollView>
        </CollapsibleView>

        {data?.rooms?.map((room, idx: number) => (
          <CollapsibleView
            key={`${room.type}${+idx}`}
            title={`${data?.rooms?.length} Room`}
          >
            <ScrollView style={styles.routesContainer} key={idx}>
              <Text fontSize={14} lineHeight={22}>
                {room.type}
              </Text>
              <View style={styles.roomContainer}>
                <View style={GlobalStyles.rowJustifyBetween}>
                  <Text
                    fontWeight="400"
                    fontSize={12}
                    lineHeight={18}
                    color="Neutral400"
                  >
                    Adults
                  </Text>
                  <Text
                    fontWeight="600"
                    fontSize={14}
                    lineHeight={21}
                    color="BrandBlueLight"
                  >
                    {room.adults}
                  </Text>
                </View>
                {room?.children !== undefined &&
                  room?.children !== null &&
                  room?.children !== "0" && (
                    <View style={GlobalStyles.rowJustifyBetween}>
                      <Text
                        fontWeight="400"
                        fontSize={12}
                        lineHeight={18}
                        color="Neutral400"
                      >
                        Children
                      </Text>
                      <Text
                        fontWeight="600"
                        fontSize={14}
                        lineHeight={21}
                        color="BrandBlueLight"
                      >
                        {room.children}
                      </Text>
                    </View>
                  )}
                {room?.children_age !== undefined &&
                  room?.children_age !== null &&
                  room?.children_age !== "0" &&
                  room?.children_age !== "" && (
                    <View style={GlobalStyles.rowJustifyBetween}>
                      <Text
                        fontWeight="400"
                        fontSize={12}
                        lineHeight={18}
                        color="Neutral400"
                      >
                        Age
                      </Text>
                      <Text
                        fontWeight="600"
                        fontSize={14}
                        lineHeight={21}
                        color="BrandBlueLight"
                      >
                        {room.children_age}
                      </Text>
                    </View>
                  )}

                {current_path.includes("quotation") && (
                  <>
                    <View style={GlobalStyles.rowJustifyBetween}>
                      <Text
                        fontWeight="400"
                        fontSize={12}
                        lineHeight={18}
                        color="Neutral400"
                      >
                        Room Price
                      </Text>
                      <Text
                        fontWeight="600"
                        fontSize={14}
                        lineHeight={21}
                        color="BrandBlueLight"
                      >
                        {CurrencyFormatter.format(Number(room?.price))}
                      </Text>
                    </View>
                    <View style={GlobalStyles.rowJustifyBetween}>
                      <Text
                        fontWeight="400"
                        fontSize={12}
                        lineHeight={18}
                        color="Neutral400"
                      >
                        Room Discount
                      </Text>
                      <Text
                        fontWeight="600"
                        fontSize={14}
                        lineHeight={21}
                        color="BrandBlueLight"
                      >
                        {room.discount}%
                      </Text>
                    </View>
                    <View
                      style={[
                        GlobalStyles.rowJustifyBetween,
                        styles.creditContainer,
                      ]}
                    >
                      <Text
                        fontWeight="400"
                        fontSize={12}
                        lineHeight={18}
                        color="Neutral400"
                        style={styles.creditText}
                      >
                        Credit (can Be Used On any Future Refundable Hotel
                        Bookings)
                      </Text>
                      <Text
                        fontWeight="600"
                        fontSize={14}
                        lineHeight={21}
                        color="BrandBlueLight"
                        style={styles.creditResponse}
                      >
                        {room.discount_credit}%
                        {` (Equivalent To ${CurrencyFormatter.format(
                          (Number(room.discount_credit) / 100) *
                            Number(room.price)
                        )})`}
                      </Text>
                    </View>
                    <View style={GlobalStyles.rowJustifyBetween}>
                      <Text
                        fontWeight="400"
                        fontSize={12}
                        lineHeight={18}
                        color="Neutral400"
                      >
                        Taxes
                      </Text>
                      <Text
                        fontWeight="600"
                        fontSize={14}
                        lineHeight={21}
                        color="BrandBlueLight"
                      >
                        {CurrencyFormatter.format(Number(room?.taxes_fee))}
                      </Text>
                    </View>
                  </>
                )}
              </View>
            </ScrollView>
          </CollapsibleView>
        ))}

        {current_path.includes("quotation") && (
          <CollapsibleView title="Price">
            <ScrollView>
              <View style={styles.priceContainer}>
                {data?.city_tax !== undefined &&
                  data?.city_tax !== null &&
                  String(data?.city_tax) !== "0.00" && (
                    <View style={GlobalStyles.rowJustifyBetween}>
                      <Text
                        style={styles.creditText}
                        fontWeight="400"
                        fontSize={12}
                        lineHeight={18}
                        color="Neutral400"
                      >
                        City Tax (payable Directly At The Property)
                      </Text>
                      <Text
                        fontWeight="600"
                        fontSize={14}
                        lineHeight={21}
                        color="BrandBlueLight"
                      >
                        Approx{" "}
                        {CurrencyFormatter.format(Number(data?.city_tax))}
                      </Text>
                    </View>
                  )}
                {data?.tourism_fee !== undefined &&
                  data?.tourism_fee !== null &&
                  String(data?.tourism_fee) !== "0.00" && (
                    <View style={GlobalStyles.rowJustifyBetween}>
                      <Text
                        style={styles.creditText}
                        fontWeight="400"
                        fontSize={12}
                        lineHeight={18}
                        color="Neutral400"
                      >
                        Tourism Fee (payable Directly At The Property)
                      </Text>
                      <Text
                        fontWeight="600"
                        fontSize={14}
                        lineHeight={21}
                        color="BrandBlueLight"
                      >
                        Approx{" "}
                        {CurrencyFormatter.format(Number(data?.tourism_fee))}
                      </Text>
                    </View>
                  )}
                {data?.damage_deposit !== undefined &&
                  data?.damage_deposit !== null &&
                  data?.damage_deposit > 0 && (
                    <View style={GlobalStyles.rowJustifyBetween}>
                      <Text
                        style={styles.creditText}
                        fontWeight="400"
                        fontSize={12}
                        lineHeight={18}
                        color="Neutral400"
                      >
                        Damage Deposit (payable Directly At The Property,
                        Refundable At Check-out)
                      </Text>
                      <Text
                        fontWeight="600"
                        fontSize={14}
                        lineHeight={21}
                        color="BrandBlueLight"
                      >
                        Approx{" "}
                        {CurrencyFormatter.format(Number(data?.damage_deposit))}
                      </Text>
                    </View>
                  )}
                {!!Number(data?.total_price_before_discount) &&
                  !!Number(data?.discount_credit_total_amount) && (
                    <View style={GlobalStyles.rowJustifyBetween}>
                      <Text
                        fontWeight="400"
                        fontSize={12}
                        lineHeight={18}
                        color="Neutral400"
                      >
                        Price Before Discount
                      </Text>
                      <Text
                        fontWeight="600"
                        fontSize={14}
                        lineHeight={21}
                        color="BrandBlueLight"
                      >
                        {CurrencyFormatter.format(
                          Number(data?.total_price_before_discount)
                        )}
                      </Text>
                    </View>
                  )}

                {Number(data.total_discount_amount) !== 0 && (
                  <View style={GlobalStyles.rowJustifyBetween}>
                    <Text
                      fontWeight="400"
                      fontSize={12}
                      lineHeight={18}
                      color="Neutral400"
                    >
                      Total Discount Amount{" "}
                    </Text>
                    <Text
                      fontWeight="600"
                      fontSize={14}
                      lineHeight={21}
                      color="BrandBlueLight"
                    >
                      -{" "}
                      {CurrencyFormatter.format(
                        Number(data.total_discount_amount)
                      )}
                    </Text>
                  </View>
                )}

                {Number(data.amount_deducted_from_wallet) !== 0 && (
                  <View style={GlobalStyles.rowJustifyBetween}>
                    <Text
                      fontWeight="400"
                      fontSize={12}
                      lineHeight={18}
                      color="Neutral400"
                    >
                      Amount Deducted From Wallet{" "}
                    </Text>
                    <Text
                      fontWeight="600"
                      fontSize={14}
                      lineHeight={21}
                      color="BrandBlueLight"
                    >
                      -{" "}
                      {CurrencyFormatter.format(
                        Number(data.amount_deducted_from_wallet)
                      )}
                    </Text>
                  </View>
                )}

                <View style={GlobalStyles.rowJustifyBetween}>
                  <Text
                    fontWeight="400"
                    fontSize={12}
                    lineHeight={18}
                    color="Neutral400"
                  >
                    Total
                  </Text>
                  <Text
                    fontWeight="600"
                    fontSize={14}
                    lineHeight={21}
                    color="BrandBlueLight"
                  >
                    {CurrencyFormatter.format(Number(data?.total))}
                  </Text>
                </View>
              </View>
            </ScrollView>
          </CollapsibleView>
        )}
        {current_path.includes("confirmation") && (
          <CollapsibleView title="Hotel Rules">
            <ScrollView style={styles.roomText_container}>
              <Text fontSize={16} lineHeight={22}>
                {data.hotel_rules}
              </Text>
            </ScrollView>
          </CollapsibleView>
        )}
      </View>
    </View>
  );
}

export default AccommodationQuotationView;
