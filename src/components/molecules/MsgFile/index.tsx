import { Platform, TouchableOpacity, View } from "react-native";
import * as FileSystem from "expo-file-system";
import { shareAsync } from "expo-sharing";
import Toast from "react-native-toast-message";
import Text from "@/components/atoms/Text";
import { Feather } from "@expo/vector-icons";
import Colors from "@/constants/Colors";
import { useState } from "react";
import LoadingComponent from "@/components/atoms/LoadingComponent";

export default function MsgFile({
  file,
  fromReply = false,
}: {
  file: string;
  fromReply?: boolean;
}) {
  const [isDownloading, setIsDownloading] = useState(false);
  const showToast = (text: string, type?: string) => {
    Toast.show({
      type: type ?? "success",
      text1: text,
    });
  };
  const save = async (uri: string, filename: string, mimetype: string) => {
    try {
      if (Platform.OS === "android") {
        const permissions =
          await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

        if (permissions.granted) {
          const base64 = await FileSystem.readAsStringAsync(uri, {
            encoding: FileSystem.EncodingType.Base64,
          });
          const fileUri =
            await FileSystem.StorageAccessFramework.createFileAsync(
              permissions.directoryUri,
              filename,
              mimetype
            );
          await FileSystem.writeAsStringAsync(fileUri, base64, {
            encoding: FileSystem.EncodingType.Base64,
          });
          showToast("Downloaded successfully");
        } else {
          await shareAsync(uri);
          showToast("Downloaded successfully");
        }
      } else {
        await shareAsync(uri);
        showToast("Downloaded successfully");
      }
    } catch (error) {
      showToast("An error occurred during download", "error");
      console.error(`download error: ${error}`);
    }
  };
  // eslint-disable-next-line consistent-return
  const download = async (url: string) => {
    const filename = url.split("/").at(-1);
    if (!filename) return showToast("An error occurred during download");
    setIsDownloading(true);
    const result = await FileSystem.downloadAsync(
      url,
      FileSystem.documentDirectory + filename
    );
    await save(result.uri, filename, result.headers["Content-Type"]);
    setIsDownloading(false);
  };

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Text
        fontSize={14}
        style={{ color: Colors.DarkGray, marginTop: 8, maxWidth: "80%" }}
      >
        {file?.split("/").at(-1)}
      </Text>

      {!fromReply && !isDownloading && (
        <TouchableOpacity onPress={() => download(file)}>
          <Feather name="download" size={23} color={Colors.DarkGray} />
        </TouchableOpacity>
      )}
      {!fromReply && isDownloading && <LoadingComponent />}
    </View>
  );
}
