import Icon from "@/components/atoms/Icon";
import { TouchableOpacity, View } from "react-native";
import Text from "@/components/atoms/Text";
import Colors from "@/constants/Colors";
import dayjs from "dayjs";
import { GeneralQuotationGetReq } from "@/apis/types/generalQuotations";
import styles from "./styles";

function QuotationCardView({
  service,
  quotationId,
  onPress,
  data,
  isLastChild,
}: {
  service: string;
  quotationId: string;
  onPress?: () => void;
  data: GeneralQuotationGetReq;
  isLastChild?: boolean;
}) {
  const hotelName = data?.accomodation_quotations?.[0]?.name;
  const flightName = data?.flight_quotations?.[0]?.routes?.[0]
    ? `${data?.flight_quotations?.[0]?.routes?.[0]?.departure_city_name_new} To ${data?.flight_quotations?.[0]?.routes?.[0]?.arrival_city_name_new}`
    : undefined;
  const generalName = data?.quotations?.[0]?.quotation_type_name;

  const name = `${service} : ${hotelName ?? flightName ?? generalName}`;

  const start = dayjs(data?.accomodation_quotations?.[0]?.check_in_date);
  const end = dayjs(data?.accomodation_quotations?.[0]?.check_out_date);
  const nightsCount = end.diff(start, "day");

  return (
    <TouchableOpacity
      onPress={onPress}
      style={
        isLastChild ? styles.cardContainerBorderless : styles.cardContainer
      }
    >
      <View style={styles.quotationDetails}>
        <Icon
          style={{ marginTop: 5 }}
          name={
            (hotelName && "accommodation") ??
            (flightName && "flight") ??
            "quotations"
          }
          color={Colors.Dark100}
          size={24}
        />
        <View style={styles.titleAndServiceType}>
          {name !== undefined && (
            <Text
              color="Dark"
              fontWeight={400}
              fontFamily="Poppins400"
              lineHeight={24}
              fontSize={16}
            >
              {name}
            </Text>
          )}
          {data?.accomodation_quotations?.[0]?.check_in_date ? (
            <Text
              fontFamily="Poppins400"
              color="Dark300"
              fontSize={14}
              lineHeight={16}
            >
              {dayjs(data?.accomodation_quotations?.[0]?.check_in_date).format(
                "DD MMM"
              )}
              {nightsCount
                ? `, ${nightsCount} night${nightsCount > 1 ? "s" : ""}`
                : ""}
            </Text>
          ) : null}
          <Text fontFamily="Poppins400" color="Dark300" lineHeight={21}>
            {data?.is_confirmed
              ? `Confirmation # : ${quotationId}`
              : `Quotation # : ${quotationId}`}
          </Text>
        </View>
        <View style={styles.arrow}>
          <Icon
            style={{ marginTop: 5 }}
            name="arrow-right"
            color={Colors.Dark100}
            size={24}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default QuotationCardView;
