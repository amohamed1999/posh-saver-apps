import { View } from "react-native";
import Text from "@/components/atoms/Text";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import { useLocalSearchParams } from "expo-router";
import {
  useGetInvoiceByIdQuery,
  useGetInvoiceByStatusQuery,
} from "@/apis/services/invoice";
import CollapsibleView from "@/components/molecules/CollapseMolecule";
import ImgCollection from "@/components/molecules/ImgCollection";
import { useState } from "react";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import styles from "./styles";
function InvoicesId() {
  const [imgCollectionModalData, setImgCollectionModalData] = useState<
    { url: string }[]
  >([]);

  const { invoiceId } = useLocalSearchParams();

  const {
    data: invoiceDetails,
    isLoading,
    isError,
  } = useGetInvoiceByIdQuery(Number(invoiceId), {
    skip: !invoiceId,
  });

  return (
    <>
      <PageTitleHeader showSecondaryHeader />
      <ScreenWrapper>
        <View style={styles.container}>
          <CollapsibleView title="Invocies Details">
            <View style={styles.name}>
              <Text>Name :</Text>
              <Text>{invoiceDetails?.customer_name}</Text>
            </View>
            <View style={styles.name}>
              <Text>amount :</Text>
              <Text>{invoiceDetails?.amount}</Text>
            </View>
            <View style={styles.name}>
              <Text>currency :</Text>
              <Text>{invoiceDetails?.currency}</Text>
            </View>

            <View style={styles.name}>
              <Text>status :</Text>
              <Text>{invoiceDetails?.status}</Text>
            </View>

            <View style={styles.name}>
              <Text>customer_mobile :</Text>
              <Text>{invoiceDetails?.customer_mobile}</Text>
            </View>
          </CollapsibleView>

          <CollapsibleView title="Attachments">
            <ImgCollection
              imgsdata={
                invoiceDetails?.invoice_attachments?.map(
                  (item) => item.attachment
                ) || []
              }
              setModalImgs={(data) => setImgCollectionModalData(data)}
            />
          </CollapsibleView>
        </View>
      </ScreenWrapper>
    </>
  );
}

export default InvoicesId;
