"use client";

import { usePathname } from "expo-router";
import dayjs from "dayjs";
import { View, ScrollView } from "react-native";
import Text from "@/components/atoms/Text";
import GlobalStyles from "@/constants/GlobalStyles";
import CollapsibleView from "@/components/molecules/CollapseMoleculePosh";
import styles from "./styles";
import { GeneralQuotationGetReq } from "../../../apis/types/generalQuotations";
import { FlightQuotation } from "../../../apis/types/flightQuotation";

function FlightQuotationView({
  flight,
  generalQuotation,
}: {
  flight?: FlightQuotation;
  generalQuotation: GeneralQuotationGetReq;
}) {
  const current_path = usePathname();
  const CurrencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: generalQuotation?.currency ?? "GBP",
  });
  const sortedParams = flight?.parameters?.length
    ? // eslint-disable-next-line no-unsafe-optional-chaining
      [...flight?.parameters].sort((a: any, b: any) => a.order - b.order)
    : [];

  return (
    <View style={styles.viewContainer}>
      {sortedParams.map((item) => (
        <CollapsibleView title="Name">
          <ScrollView>
            <View style={styles.rowJustifyBetween}>
              <Text
                fontWeight="400"
                fontSize={12}
                lineHeight={18}
                color="Neutral400"
              >
                {item.name}
              </Text>
              <Text
                fontWeight="600"
                fontSize={14}
                lineHeight={21}
                color="BrandBlueLight"
              >
                {item.value}
              </Text>
            </View>
          </ScrollView>
        </CollapsibleView>
      ))}

      <View style={styles.viewContainer}>
        <CollapsibleView title="Number">
          <ScrollView>
            <View style={GlobalStyles.rowJustifyBetween}>
              <Text
                fontWeight="400"
                fontSize={12}
                lineHeight={18}
                color="Neutral400"
              >
                Confirmation Number
              </Text>
              <Text
                fontWeight="600"
                fontSize={14}
                lineHeight={21}
                color="BrandBlueLight"
              >
                {flight?.confirmation_number}
              </Text>
            </View>
          </ScrollView>
        </CollapsibleView>
        {flight?.passengers.map((data: any, index: number) => (
          <CollapsibleView title="Passenger">
            <ScrollView>
              <View style={styles.passengerContainer} key={index}>
                <Text fontSize={16} lineHeight={22}>
                  Passenger {index + 1}
                </Text>
                <View style={styles.passengerInfo}>
                  <View style={GlobalStyles.rowJustifyBetween}>
                    <Text
                      fontWeight="400"
                      fontSize={12}
                      lineHeight={18}
                      color="Neutral400"
                    >
                      {data.client_name}
                    </Text>
                    <Text
                      fontWeight="600"
                      fontSize={14}
                      lineHeight={21}
                      color="BrandBlueLight"
                    >
                      {data.is_child ? "Child" : "Adult"}
                    </Text>
                  </View>
                  {data.no_of_adults !== null &&
                    data.no_of_adults !== undefined &&
                    data.no_of_adults > 0 && (
                      <View style={GlobalStyles.rowJustifyBetween}>
                        <Text
                          fontWeight="400"
                          fontSize={12}
                          lineHeight={18}
                          color="Neutral400"
                        >
                          Number Of Adults
                        </Text>
                        <Text
                          fontWeight="600"
                          fontSize={14}
                          lineHeight={21}
                          color="BrandBlueLight"
                        >
                          {data.no_of_adults}
                        </Text>
                      </View>
                    )}
                  {data.no_of_teens !== null &&
                    data.no_of_teens !== undefined &&
                    data.no_of_teens > 0 && (
                      <View style={GlobalStyles.rowJustifyBetween}>
                        <Text
                          fontWeight="400"
                          fontSize={12}
                          lineHeight={18}
                          color="Neutral400"
                        >
                          Number Of Teens
                        </Text>
                        <Text
                          fontWeight="600"
                          fontSize={14}
                          lineHeight={21}
                          color="BrandBlueLight"
                        >
                          {data.no_of_teens}
                        </Text>
                      </View>
                    )}
                  {data.no_of_children !== null &&
                    data.no_of_children !== undefined &&
                    data.no_of_children > 0 && (
                      <View style={GlobalStyles.rowJustifyBetween}>
                        <Text
                          fontWeight="400"
                          fontSize={12}
                          lineHeight={18}
                          color="Neutral400"
                        >
                          Number Of Childreen
                        </Text>
                        <Text
                          fontWeight="600"
                          fontSize={14}
                          lineHeight={21}
                          color="BrandBlueLight"
                        >
                          {data.no_of_children}
                        </Text>
                      </View>
                    )}
                  {data.no_of_infants !== null &&
                    data.no_of_infants !== undefined &&
                    data.no_of_infants > 0 && (
                      <View style={GlobalStyles.rowJustifyBetween}>
                        <Text
                          fontWeight="400"
                          fontSize={12}
                          lineHeight={18}
                          color="Neutral400"
                        >
                          Number Of Infants
                        </Text>
                        <Text
                          fontWeight="600"
                          fontSize={14}
                          lineHeight={21}
                          color="BrandBlueLight"
                        >
                          {data.no_of_infants}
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
                      Price
                    </Text>
                    <Text
                      fontWeight="600"
                      fontSize={14}
                      lineHeight={21}
                      color="BrandBlueLight"
                    >
                      {data.price} EGP
                    </Text>
                  </View>
                  {data.taxes_fee !== null &&
                    data.taxes_fee !== undefined &&
                    String(data.taxes_fee) !== "0.00" && (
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
                          {data.taxes_fee} EGP
                        </Text>
                      </View>
                    )}
                  {data.discount_credit !== null &&
                    data.discount_credit !== undefined &&
                    data.discount_credit > 0 && (
                      <View style={GlobalStyles.rowJustifyBetween}>
                        <Text
                          fontWeight="400"
                          fontSize={12}
                          lineHeight={18}
                          color="Neutral400"
                        >
                          Credit
                        </Text>
                        <Text
                          fontWeight="600"
                          fontSize={14}
                          lineHeight={21}
                          color="BrandBlueLight"
                        >
                          {data.discount_credit} % (equivalent to EGP
                          {(Number(data.discount_credit) / 100) *
                            Number(data.price)}
                          )
                        </Text>
                      </View>
                    )}

                  {data.discount !== null &&
                    data.discount !== undefined &&
                    String(data.discount) !== "0.00" && (
                      <View style={GlobalStyles.rowJustifyBetween}>
                        <Text
                          fontWeight="400"
                          fontSize={12}
                          lineHeight={18}
                          color="Neutral400"
                        >
                          Discount
                        </Text>
                        <Text
                          fontWeight="600"
                          fontSize={14}
                          lineHeight={21}
                          color="BrandBlueLight"
                        >
                          {data.discount}%
                        </Text>
                      </View>
                    )}
                </View>
              </View>
            </ScrollView>
          </CollapsibleView>
        ))}
        {flight?.routes.map((data: any, index: number) => (
          <CollapsibleView
            title={data.is_transit ? "Transit Route" : "Flight Details"}
          >
            <ScrollView>
              <View style={styles.routesContainer} key={index}>
                <View style={styles.flightInfoGroupContainer}>
                  <Text fontSize={16} lineHeight={22}>
                    {data.departure_city_name} ({data.departure_airport}) To
                    {data.arrival_city_name} ({data.arrival_airport})
                  </Text>
                  <View
                    style={[GlobalStyles.row, { flexWrap: "wrap", gap: 10 }]}
                  >
                    <View style={styles.airportDetailsColumn}>
                      <View style={GlobalStyles.row}>
                        <Text fontSize={16} lineHeight={22}>
                          {dayjs(data.departure_datetime).format("HH:mm")}{" "}
                          {data.departure_airport_code}
                        </Text>
                      </View>
                      <Text fontSize={14}>
                        {dayjs(data.departure_datetime).format("DD/MM/YY")}
                      </Text>
                      <Text fontSize={14}>
                        Dep. Terminal: {data.departure_terminal}
                      </Text>
                    </View>
                    <Text style={styles.underlineSeparator} />

                    <View style={styles.airportDetailsColumn}>
                      <View>
                        <Text fontSize={16} lineHeight={22}>
                          {dayjs(data.arrival_datetime).format("HH:mm")}{" "}
                          {data.arrival_airport_code}
                        </Text>
                      </View>
                      <View style={styles.datesContainer}>
                        <Text fontSize={14}>
                          {dayjs(data.arrival_datetime).format("DD/MM/YY")}
                        </Text>
                      </View>
                      <View style={styles.datesContainer}>
                        <Text fontSize={14}>
                          Arr. Terminal: {data.arrival_terminal}
                        </Text>
                      </View>
                    </View>
                  </View>
                  <Text fontSize={14}>Flight Number: {data.flight_number}</Text>
                  <Text fontSize={14}>Duration: {data.duration}</Text>
                  <Text fontSize={14}>Cabin: {data.cabin}</Text>
                  <Text fontSize={14}>Baggage: {data.baggage_allowance}</Text>
                  <Text fontSize={14}>Operated By: {data.airline}</Text>
                </View>
              </View>
              {current_path.includes("quotation") &&
                data.cancelation_before_datetime && (
                  <View
                    style={[GlobalStyles.rowJustifyBetween, styles.spaceTop]}
                  >
                    <Text color="Gold" fontSize={14}>
                      Refundable
                    </Text>
                    <Text fontSize={14}>
                      {new Date(
                        data.cancelation_before_datetime
                      ).toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </Text>
                  </View>
                )}
            </ScrollView>
          </CollapsibleView>
        ))}
        {current_path.includes("quotation") && (
          <CollapsibleView title="Price">
            <ScrollView>
              {!!Number(flight?.total_price_before_discount) &&
                !!Number(flight?.discount_credit_total_amount) && (
                  <View
                    style={[GlobalStyles.rowJustifyBetween, styles.spaceTop]}
                  >
                    <Text fontSize={14}>Price Before Discount</Text>
                    <Text fontSize={14}>
                      {CurrencyFormatter.format(
                        Number(flight?.total_price_before_discount)
                      )}
                    </Text>
                  </View>
                )}

              {Number(flight?.total_discount_amount) !== 0 && (
                <View style={[GlobalStyles.rowJustifyBetween, styles.spaceTop]}>
                  <Text fontSize={14}>Total Discount Amount</Text>
                  <Text fontSize={14}>
                    -{" "}
                    {CurrencyFormatter.format(
                      Number(flight?.total_discount_amount)
                    )}
                  </Text>
                </View>
              )}

              {Number(flight?.amount_deducted_from_wallet) !== 0 && (
                <View style={[GlobalStyles.rowJustifyBetween, styles.spaceTop]}>
                  <Text fontSize={14}>Amount Deducted From Wallet </Text>
                  <Text fontSize={14}>
                    -{" "}
                    {CurrencyFormatter.format(
                      Number(flight?.amount_deducted_from_wallet)
                    )}
                  </Text>
                </View>
              )}

              <View style={[GlobalStyles.rowJustifyBetween, styles.spaceTop]}>
                <Text fontSize={14}>Total</Text>
                <Text fontSize={14}>
                  {CurrencyFormatter.format(Number(flight?.total))}
                </Text>
              </View>
            </ScrollView>
          </CollapsibleView>
        )}
      </View>
    </View>
  );
}

export default FlightQuotationView;
