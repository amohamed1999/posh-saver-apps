/* eslint-disable no-restricted-syntax */
import { Pressable, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import Img from "@/components/atoms/Image";
import Text from "@/components/atoms/Text";
import * as FileSystem from "expo-file-system";
import Toast from "react-native-toast-message";
import * as MediaLibrary from "expo-media-library";
import Colors from "@/constants/Colors";
import { useState } from "react";
import LoadingComponent from "@/components/atoms/LoadingComponent";
import styles from "./styles";

export default function ImgCollection({
  msgId,
  imgsdata,
  setModalImgs,
  fromReply = false,
}: {
  msgId?: number;
  imgsdata: string[];
  setModalImgs?: (data: { url: string }[]) => void;
  fromReply?: boolean;
}) {
  const [isDownloading, setIsDownloading] = useState(false);
  const downloadBulkImage = async (imageUrls: string[]) => {
    try {
      // Request permission to access media library
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== "granted") {
        Toast.show({
          type: "error",
          text1: "Permission denied to access media library",
        });
        return;
      }

      // eslint-disable-next-line consistent-return
      setIsDownloading(true);
      await Promise.all(
        imageUrls.map(async (imageUrl) => {
          try {
            // Download each image to the app's file system

            const fileExtention = imageUrl.split("/").at(-1);
            const fileUri = `${FileSystem.documentDirectory}${fileExtention}`;

            const { uri } = await FileSystem.downloadAsync(imageUrl, fileUri);

            await MediaLibrary.createAssetAsync(uri);
          } catch (error) {
            Toast.show({
              type: "error",
              text1: "Failed to download an image",
            });
            console.error("Error downloading image:", error);
          }
        })
      );
      setIsDownloading(false);
      Toast.show({
        type: "success",
        text1: "Downloaded successfully",
      });
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Download failed",
      });
      setIsDownloading(false);
    }
  };

  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <Pressable
        onPress={() =>
          setModalImgs?.(imgsdata.map((image) => ({ url: image })))
        }
        style={{ flexShrink: 1 }}
      >
        <View style={styles.imgCollectionContainer}>
          {imgsdata.map((image, index) => {
            if (index > 3) return;
            // eslint-disable-next-line consistent-return
            return (
              <View
                key={`${msgId}No.${image}${index}}`}
                style={styles.imageItemContainer}
              >
                <Img
                  source={image}
                  style={styles.imginside}
                  contentFit="cover"
                />
                {imgsdata.length > 4 && index === 3 && (
                  <View style={styles.imageOverlay}>
                    <Text fontFamily="font600" fontSize={32}>
                      +{imgsdata.length - 4}
                    </Text>
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </Pressable>
      {!fromReply && !isDownloading && (
        <TouchableOpacity onPress={() => downloadBulkImage(imgsdata)}>
          <Feather name="download" size={23} color={Colors.DarkGray} />
        </TouchableOpacity>
      )}
      {!fromReply && isDownloading && <LoadingComponent />}
    </View>
  );
}
