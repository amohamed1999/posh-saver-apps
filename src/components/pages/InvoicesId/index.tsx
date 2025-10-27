import { Modal, Platform, View } from "react-native";
import Text from "@/components/atoms/Text";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import { useLocalSearchParams } from "expo-router";
import { useGetInvoiceByIdQuery } from "@/apis/services/invoice";
import CollapsibleView from "@/components/molecules/CollapseMolecule";
import ImgCollection from "@/components/molecules/ImgCollection";
import { useState } from "react";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import styles from "./styles";
import Status from "@/components/atoms/StatusChip";
import Icon from "@/components/atoms/Icon";
import ImageViewer from "react-native-image-zoom-viewer";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function InvoicesId() {
  const [imgCollectionModalData, setImgCollectionModalData] = useState<
    { url: string }[]
  >([]);
  const insets = useSafeAreaInsets();

  const { invoiceId } = useLocalSearchParams();

  const { data: invoiceDetails } = useGetInvoiceByIdQuery(Number(invoiceId), {
    skip: !invoiceId,
  });

  return (
    <>
      <PageTitleHeader showSecondaryHeader />
      <ScreenWrapper>
        <View style={styles.container}>
          <CollapsibleView title="Invocies Details">
            <View style={styles.name}>
              <Text>Invoice Number:</Text>
              <Text>#{invoiceDetails?.id}</Text>
            </View>
            <View style={styles.name}>
              <Text>amount:</Text>
              <Text>{invoiceDetails?.amount}</Text>
            </View>

            <View style={styles.name}>
              <Text>status:</Text>
              <Status
                state={
                  invoiceDetails?.status === "pending"
                    ? "pending"
                    : invoiceDetails?.status === "approved"
                      ? "success"
                      : "danger"
                }
                text={invoiceDetails?.status?.toUpperCase()}
                size="large"
              />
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
      <Modal
        visible={!!imgCollectionModalData.length}
        transparent
        onRequestClose={() => setImgCollectionModalData([])}
        animationType="slide"
      >
        <Icon
          color="White"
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
    </>
  );
}

export default InvoicesId;
