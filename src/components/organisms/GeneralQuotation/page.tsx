import { useState } from "react";
import dayjs from "dayjs";
import { usePathname } from "expo-router";
import { View, ScrollView, Modal, Platform } from "react-native";
import GlobalStyles from "@/constants/GlobalStyles";
import Text from "@/components/atoms/Text";
import CollapsibleView from "@/components/molecules/CollapseMoleculePosh";
import ImgCollection from "@/components/molecules/ImgCollection";
import Icon from "@/components/atoms/Icon";
import Colors from "@/constants/Colors";
import ImageViewer from "react-native-image-zoom-viewer";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { GeneralTypeOfQuotations } from "../../../apis/types/generalTypeOfQuotaions";
import { GeneralQuotationGetReq } from "../../../apis/types/generalQuotations";
import styles from "./styles";

function GeneralQuotationView({
  generalQuotation,
  generalData,
}: {
  generalQuotation?: GeneralQuotationGetReq;
  generalData: GeneralTypeOfQuotations;
}) {
  const current_path = usePathname();
  const CurrencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: generalQuotation?.currency ?? "GBP",
  });

  const insets = useSafeAreaInsets();
  const [imgCollectionModalData, setImgCollectionModalData] = useState<
    { url: string }[]
  >([]);

  return (
    <View style={styles.viewContainer}>
      <CollapsibleView title={generalData?.quotation_type_name}>
        <ScrollView>
          <View style={styles.passengerInfo}>
            {generalData?.parameters.map((data: any) => (
              <View style={GlobalStyles.rowJustifyBetween} key={data.id}>
                <Text
                  fontWeight="400"
                  fontSize={12}
                  lineHeight={18}
                  color="Neutral400"
                >
                  {" "}
                  {data.name}{" "}
                </Text>
                <Text
                  fontWeight="600"
                  fontSize={14}
                  lineHeight={21}
                  color="BrandBlueLight"
                >
                  {data.value}
                </Text>
              </View>
            ))}
            {generalData?.cancelation_before && (
              <View style={GlobalStyles.rowJustifyBetween}>
                <Text fontSize={14}>
                  {" "}
                  {generalData?.cancelation_before
                    ? "Refundable"
                    : "Non-Refundable"}{" "}
                </Text>
                <Text fontSize={14}>
                  {dayjs(generalData?.cancelation_before_date).format(
                    "DD/MM/YYYY"
                  )}
                </Text>
              </View>
            )}
          </View>
        </ScrollView>
      </CollapsibleView>
      {!!generalData.attachments?.length && (
        <CollapsibleView title="Attachments">
          <ImgCollection
            imgsdata={generalData.attachments.map((item) => item.image)}
            setModalImgs={(data) => setImgCollectionModalData(data)}
          />
        </CollapsibleView>
      )}
      {current_path.includes("quotation") && (
        <CollapsibleView title="Price">
          <ScrollView>
            <View style={[styles.spaceTop, styles.spaceGap]}>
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
                  {CurrencyFormatter.format(Number(generalData?.price))}
                </Text>
              </View>
              {generalData?.taxes_fee !== null &&
                generalData?.taxes_fee !== undefined &&
                generalData?.taxes_fee !== "0.00" && (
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
                      {CurrencyFormatter.format(Number(generalData?.taxes_fee))}
                    </Text>
                  </View>
                )}
              {generalData.discount !== null &&
                generalData.discount !== undefined &&
                String(generalData.discount) !== "0.00" && (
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
                      {generalData.discount} %
                    </Text>
                  </View>
                )}
              {generalData?.discount_credit !== null &&
                generalData?.discount_credit !== undefined &&
                Number(generalData?.discount_credit) > 0 && (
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
                      {Number(generalData?.discount_credit)} %{" "}
                      {`(equivalent_to ${CurrencyFormatter.format(
                        (Number(generalData?.discount_credit) / 100) *
                          Number(generalData?.price)
                      )})`}
                    </Text>
                  </View>
                )}

              {!!Number(generalData.total_price_before_discount) &&
                (!!Number(generalData.discount) ||
                  !!Number(generalData.discount_credit)) && (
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
                        Number(generalData?.total_price_before_discount)
                      )}
                    </Text>
                  </View>
                )}

              {Number(generalData.total_discount_amount) !== 0 && (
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
                      Number(generalData?.total_discount_amount)
                    )}
                  </Text>
                </View>
              )}

              {Number(generalData.amount_deducted_from_wallet) !== 0 && (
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
                      Number(generalData?.amount_deducted_from_wallet)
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
                  {CurrencyFormatter.format(Number(generalData?.total))}
                </Text>
              </View>
            </View>
          </ScrollView>
        </CollapsibleView>
      )}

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
    </View>
  );
}

export default GeneralQuotationView;
