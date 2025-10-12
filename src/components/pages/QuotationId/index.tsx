import { useCallback, useState } from "react";
import dayjs from "dayjs";
import {
  BackHandler,
  Modal,
  Platform,
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import Text from "@/components/atoms/Text";
import GlobalStyles from "@/constants/GlobalStyles";
import { useLocalSearchParams, useRouter, Link } from "expo-router";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import {
  useApproveQuotationWalletDeductionMutation,
  useGetGeneralQuotationQuery,
  useRequestcancelationQuotationMutation,
} from "@/apis/services/generalQuotations";
import AccommodationQuotationView from "@/components/organisms/AccommodationQuotation/page";
import FlightQuotationView from "@/components/organisms/FlightQuotation/page";
import GeneralQuotationView from "@/components/organisms/GeneralQuotation/page";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import CollapsibleView from "@/components/molecules/CollapseMolecule";
import Status from "@/components/atoms/StatusChip";
import HandleErrors from "@/utils/handleErrors";
import { useFocusEffect } from "@react-navigation/native";
import Button from "@/components/atoms/Button";
import Colors from "@/constants/Colors";
import Icon from "@/components/atoms/Icon";
import ImgCollection from "@/components/molecules/ImgCollection";
import ImageViewer from "react-native-image-zoom-viewer";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import styles from "./styles";

export default function QuotationDetails() {
  const { quotationId, confirmationId } = useLocalSearchParams();

  const router = useRouter();
  const [isCancelModalVisible, setIsCancelModalVisible] = useState(false);

  const insets = useSafeAreaInsets();
  const [imgCollectionModalData, setImgCollectionModalData] = useState<
    { url: string }[]
  >([]);

  const {
    data: quotation,
    isLoading,
    refetch,
  } = useGetGeneralQuotationQuery(
    quotationId ? String(quotationId) : String(confirmationId)
  );

  const [approveWalletDeduction, { isLoading: isApproveWalletLoading }] =
    useApproveQuotationWalletDeductionMutation();

  const handleApproveWalletDeduction = () => {
    approveWalletDeduction(quotationId as string)
      .unwrap()
      .then(() => {
        refetch();
      })
      .catch(HandleErrors);
  };

  const accommodationTotals: number = quotation
    ? quotation?.accomodation_quotations?.reduce((acc, cur) => {
        return acc + Number(cur.amount_deducted_from_wallet);
      }, 0)
    : 0;
  const flightTotals: number = quotation
    ? quotation?.flight_quotations?.reduce((acc, cur) => {
        return acc + Number(cur.amount_deducted_from_wallet);
      }, 0)
    : 0;
  const generalTotals: number = quotation
    ? quotation?.quotations?.reduce((acc, cur) => {
        return acc + Number(cur.amount_deducted_from_wallet);
      }, 0)
    : 0;
  const isWalletAmountReserved =
    !!accommodationTotals || !!flightTotals || !!generalTotals;

  const CurrencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: quotation?.currency ?? "GBP",
  });

  const backButtonHandler = useCallback(() => {
    if (quotationId) {
      router.push("/profile/quotations");
    } else {
      router.push("/profile/confirmations");
    }

    return true; // Return true to indicate that we've handled the back press
  }, [router]);

  const [RequestCancellation] = useRequestcancelationQuotationMutation();

  useFocusEffect(
    useCallback(() => {
      refetch();
      const onBackPress = () => {
        return backButtonHandler();
      };

      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress
      );

      return () => subscription.remove();
    }, [backButtonHandler])
  );

  const handlerequestCancelation = (ID: string) => {
    RequestCancellation(ID)
      .unwrap()
      .then(() => {
        setIsCancelModalVisible(false);
        refetch();
      })
      .catch(HandleErrors);
  };

  return (
    <ScreenWrapper>
      <View style={GlobalStyles.rowJustifyBetween}>
        <PageTitleHeader showSecondaryHeader />
      </View>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={refetch} />
        }
      >
        <View style={styles.main}>
          <View style={styles.viewContainer}>
            <CollapsibleView
              title={quotationId ? "Quotation Details" : "Confirmation Details"}
              index={1}
              titleColor="Dark100"
            >
              <ScrollView style={styles.customerInfo}>
                <View
                  style={[GlobalStyles.rowJustifyBetween, styles.customStyle]}
                >
                  <Text
                    fontFamily="Poppins400"
                    fontSize={14}
                    lineHeight={18}
                    color="Dark200"
                  >
                    {quotation?.customer?.first_name}
                    {quotation?.customer?.last_name}
                  </Text>
                  <Text
                    fontFamily="Poppins600"
                    fontSize={14}
                    lineHeight={21}
                    color="Dark200"
                  >
                    {dayjs(quotation?.created_on).format("DD/MM/YYYY")}
                  </Text>
                </View>
                <View
                  style={[GlobalStyles.rowJustifyBetween, styles.customStyle]}
                >
                  <Text
                    fontFamily="Poppins400"
                    fontSize={14}
                    lineHeight={18}
                    color="Dark200"
                  >
                    Reference
                  </Text>
                  <Text
                    fontFamily="Poppins600"
                    fontSize={14}
                    lineHeight={21}
                    color="Dark200"
                  >
                    {quotation?.quotation_id}
                  </Text>
                </View>
                <View
                  style={[GlobalStyles.rowJustifyBetween, styles.customStyle]}
                >
                  <Text
                    fontFamily="Poppins400"
                    fontSize={14}
                    lineHeight={18}
                    color="Dark200"
                  >
                    Membership
                  </Text>
                  <Text
                    fontFamily="Poppins600"
                    fontSize={14}
                    lineHeight={21}
                    color="Dark200"
                  >
                    {quotation?.membership_name}
                  </Text>
                </View>
                <View
                  style={[GlobalStyles.rowJustifyBetween, styles.customStyle]}
                >
                  <Text
                    fontFamily="Poppins400"
                    fontSize={14}
                    lineHeight={18}
                    color="Dark200"
                  >
                    Quotation Status
                  </Text>
                  <Text
                    fontFamily="Poppins600"
                    fontSize={14}
                    lineHeight={21}
                    color="Dark200"
                  >
                    {quotation?.status?.toUpperCase()}
                  </Text>
                </View>

                {!quotation?.is_approved &&
                quotation?.status !== "cancelled" &&
                quotation?.payment_link ? (
                  <View style={GlobalStyles.rowJustifyBetween}>
                    <Text fontSize={18} lineHeight={22}>
                      Payment Link{" "}
                    </Text>
                    <Link
                      style={styles.gold}
                      target="_blank"
                      // @ts-ignore
                      href={`/profile/quotations/payment-webview/?payment_link=${encodeURIComponent(
                        String(quotation?.payment_link)
                      )}&quotation_id=${encodeURIComponent(String(quotation?.id))}`}
                    >
                      Click Here To Open
                    </Link>
                  </View>
                ) : null}

                {quotationId &&
                quotation?.is_approved &&
                quotation?.status !== "cancelled" ? (
                  <View
                    style={[
                      styles.roomText_container,
                      GlobalStyles.rowJustifyBetween,
                      styles.customStyle,
                    ]}
                  >
                    <Text fontSize={18} lineHeight={22} color="Gold">
                      This quotation is paid
                    </Text>
                  </View>
                ) : null}
              </ScrollView>
            </CollapsibleView>

            {quotation?.accomodation_quotations
              ? quotation?.accomodation_quotations?.map((data, index) => (
                  <AccommodationQuotationView
                    key={`accommodation${data.name}${+index}`}
                    data={data}
                  />
                ))
              : null}
            {quotation?.flight_quotations
              ? quotation?.flight_quotations.map((flight, index) => (
                  <FlightQuotationView
                    key={`flight${flight.confirmation_number}${+index}`}
                    generalQuotation={quotation}
                    flight={flight}
                  />
                ))
              : null}
            {quotation?.quotations
              ? quotation?.quotations.map((generalData, index) => (
                  <GeneralQuotationView
                    key={`generalTypeOfQoutations${
                      generalData.quotation_type_name
                    }${+index}`}
                    generalQuotation={quotation}
                    generalData={generalData}
                  />
                ))
              : null}
            {quotationId && (
              <CollapsibleView title="Quotation Total" titleColor="Dark100">
                <View style={GlobalStyles.rowJustifyBetween}>
                  <Text
                    fontFamily="Poppins400"
                    fontSize={14}
                    lineHeight={18}
                    color="Dark200"
                  >
                    Total
                  </Text>
                  <Text
                    fontFamily="Poppins600"
                    fontSize={14}
                    lineHeight={21}
                    color="Dark200"
                  >
                    {CurrencyFormatter.format(Number(quotation?.total))}
                  </Text>
                </View>
              </CollapsibleView>
            )}
            {quotation?.status !== "cancelled" &&
            quotation?.cancellation_request_status === null &&
            quotation?.is_approved === true ? (
              <View style={styles.roomText_container}>
                <Button
                  buttonCustomStyle={styles.cancelRequestBtn}
                  lineHeight={19}
                  onPress={() => setIsCancelModalVisible(true)}
                  title="Request Cancellation"
                />
              </View>
            ) : null}

            {quotation?.cancellation_request_status !== null ? (
              <CollapsibleView
                title=" Cancellation Request Status"
                titleColor="Dark100"
              >
                <View
                  style={[GlobalStyles.rowJustifyBetween, styles.customStyle]}
                >
                  <Status
                    state={
                      quotation?.cancellation_request_status === "pending"
                        ? "pending"
                        : quotation?.cancellation_request_status === "approved"
                          ? "success"
                          : "danger"
                    }
                    text={quotation?.cancellation_request_status?.toUpperCase()}
                    size="large"
                  />
                </View>
                {quotation?.is_refund_triggered ? (
                  <Text fontSize={18} lineHeight={22}>
                    Refund has been issued!
                  </Text>
                ) : null}
                {quotation?.refund_proof_for_client && (
                  <View style={{ gap: 10 }}>
                    <ImgCollection
                      imgsdata={[quotation?.refund_proof_for_client]}
                      setModalImgs={(data) => setImgCollectionModalData(data)}
                    />
                  </View>
                )}
              </CollapsibleView>
            ) : null}

            {quotationId &&
            !quotation?.payment_link && // if customer pays with payment link it means wallet deduction is approved automatically
            isWalletAmountReserved &&
            quotation?.status === "pending" ? (
              <View style={styles.roomText_container}>
                <Button
                  buttonCustomStyle={styles.cancelRequestBtn}
                  lineHeight={19}
                  onPress={handleApproveWalletDeduction}
                  title="Approve Wallet Deduction"
                  isLoading={isApproveWalletLoading}
                  disabled={isApproveWalletLoading}
                />
              </View>
            ) : null}
          </View>
        </View>
      </ScrollView>

      <Modal visible={isCancelModalVisible}>
        <View
          style={{
            flex: 1,
            backgroundColor: "black",
          }}
        >
          <TouchableOpacity
            onPress={() => setIsCancelModalVisible(false)}
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Icon
              color={Colors.White}
              name="Cancel"
              size={24}
              style={styles.modalCloseIcon}
            />
            <TouchableWithoutFeedback>
              <View
                style={{
                  backgroundColor: "white",
                  width: "90%",
                  padding: 20,
                  borderRadius: 10,
                  alignItems: "center",
                  gap: 20,
                }}
              >
                <Text
                  color="Dark"
                  fontFamily="font600"
                  fontSize={18}
                  lineHeight={20}
                  style={{ textAlign: "center" }}
                >
                  Are you sure you want to request cancellation for this
                  quotation?
                </Text>

                <TouchableOpacity
                  onPress={() => {
                    handlerequestCancelation(
                      confirmationId
                        ? String(confirmationId)
                        : String(quotationId)
                    );
                  }}
                  style={{
                    backgroundColor: Colors.White,
                    padding: 10,
                    borderRadius: 10,
                  }}
                >
                  <Text
                    color="Dark"
                    fontFamily="font600"
                    fontSize={14}
                    lineHeight={16}
                  >
                    Yes, Request Cancellation
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setIsCancelModalVisible(false)}
                  style={{
                    width: "100%",
                    backgroundColor: Colors.Gold,
                    padding: 10,
                    borderRadius: 10,
                    alignItems: "center",
                  }}
                >
                  <Text
                    color="Dark"
                    fontFamily="font600"
                    fontSize={14}
                    lineHeight={24}
                  >
                    No, Go Back!
                  </Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          </TouchableOpacity>
        </View>
      </Modal>

      <Modal
        visible={!!imgCollectionModalData.length}
        transparent
        onRequestClose={() => setImgCollectionModalData([])}
        animationType="slide"
      >
        <Icon
          color={Colors.White}
          name="Cancel"
          size={24}
          style={styles.modalCloseIcon}
          onPress={() => setImgCollectionModalData([])}
        />
        <ImageViewer
          style={{
            marginTop: Platform.select({
              ios: insets.top,
              android: undefined,
            }),
          }}
          imageUrls={imgCollectionModalData}
        />
      </Modal>
    </ScreenWrapper>
  );
}
