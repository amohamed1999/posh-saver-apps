import { View, Linking } from "react-native";
import Text from "@/components/atoms/Text";
import Moment from "moment";

import styles from "./styles";
import ImgCollection from "../ImgCollection";
import MsgFile from "../MsgFile";

Moment.locale("en");
export default function ReplyMsgBox({
  id,
  msg,
  imgsdata,
  name,
  files,
  direction,
}: {
  id: number;
  msg: string;
  imgsdata?: string[];
  name: string;
  files?: string[];
  direction?: string;
}) {
  // Regular expression to detect URLs
  const urlRegex = /(https?:\/\/[^\s]+)/g;

  // Split the text by URLs
  const parts = msg.split(urlRegex);

  return (
    <View style={direction === "from" ? styles.chatViewfrom : styles.chatView}>
      <View style={styles.chatMainView}>
        <View
          style={
            direction === "from"
              ? styles.chatinnerViewFrom
              : styles.chatinnerView
          }
        >
          <View style={styles.msgHeader}>
            <Text fontSize={16} color="Dark">
              {name}
            </Text>
          </View>
          <Text fontSize={14} style={{ color: "Black", marginTop: 8 }}>
            {parts.map((part) => {
              if (urlRegex.test(part)) {
                // If the part is a URL, render it as a clickable link
                return (
                  <Text
                    fontSize={14}
                    key={`${id}-${part}`}
                    style={styles.link}
                    onPress={() => Linking.openURL(part)}
                  >
                    {part}
                  </Text>
                );
              }
              // Otherwise, render it as normal text
              return part;
            })}
          </Text>

          {!!imgsdata?.length && (
            <ImgCollection imgsdata={imgsdata} fromReply />
          )}
          {!!files?.length &&
            files.map((file, index) => (
              <MsgFile key={`${id}No.${file}${index}`} file={file} fromReply />
            ))}
        </View>
      </View>
    </View>
  );
}
