import Icon from "@/components/atoms/IconOld";
import { TouchableOpacity, View } from "react-native";
import Text from "@/components/atoms/Text";
import Colors from "@/constants/Colors";
import dayjs from "dayjs";
import { GeneralQuotationGetReq } from "@/apis/types/generalQuotations";
import { Link } from "expo-router";
import styles from "./styles";

function HomeQuotationCardView({
  quotationId,
  data,
  hasSeprator,
}: {
  quotationId: string;
  data: GeneralQuotationGetReq;
  hasSeprator?: boolean;
}) {
  const hotelName = data?.accomodation_quotations?.[0]?.name;
  const flightName = data?.flight_quotations?.[0]?.routes?.[0]
    ? `${data?.flight_quotations?.[0]?.routes?.[0]?.departure_city_name_new} To ${data?.flight_quotations?.[0]?.routes?.[0]?.arrival_city_name_new}`
    : undefined;
  const generalName = data?.quotations?.[0]?.quotation_type_name;

  const name = hotelName ?? flightName ?? generalName ?? quotationId;

  const iconName =
    (hotelName && "accommodation") ?? (flightName && "flight") ?? "quotations";

  const start = dayjs(data?.accomodation_quotations?.[0]?.check_in_date);
  const end = dayjs(data?.accomodation_quotations?.[0]?.check_out_date);
  const nightsCount = end.diff(start, "day");

  return (
    <>
      <Link href={`/profile/confirmations/${data.id}`} asChild>
        <TouchableOpacity style={styles.cardContainer}>
          <View style={styles.quotationDetails}>
            <View style={styles.iconContainer}>
              <Icon
                style={{ marginTop: 5 }}
                name={iconName}
                color={Colors.White}
                size={24}
              />
            </View>
            <View style={styles.titleAndServiceType}>
              <Text color="White" fontSize={16} lineHeight={24}>
                {name}
              </Text>
              {data?.accomodation_quotations?.[0]?.check_in_date ? (
                <Text fontWeight="400" fontSize={14} lineHeight={16}>
                  {dayjs(
                    data?.accomodation_quotations?.[0]?.check_in_date
                  ).format("DD MMM")}
                  {nightsCount
                    ? `, ${nightsCount} night${nightsCount > 1 ? "s" : ""}`
                    : ""}
                </Text>
              ) : null}
              <Text fontWeight="400" fontSize={14} lineHeight={21}>
                Confirmation #: {quotationId}
              </Text>
            </View>
          </View>
          <Icon name="arrow-right" color={Colors.White} size={24} />
        </TouchableOpacity>
      </Link>
      {hasSeprator && <View style={styles.seprator} />}
    </>
  );
}

export default HomeQuotationCardView;
