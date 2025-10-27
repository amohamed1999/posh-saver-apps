import { View, Linking, TouchableOpacity } from "react-native";
import Text from "@/components/atoms/Text";
import Img from "@/components/atoms/Image";
import tickImg from "@/assets/images/tick.png";
import Moment from "moment";
import { Image } from "expo-image";
import Icon from "@/components/atoms/IconOld";
import Colors from "@/constants/Colors";
import { ChatMessage, MessageReact } from "@/apis/types/chatTypes";
import { useLazyGetReactsQuery } from "@/apis/services/chat";
import { useState } from "react";
import styles from "./styles";
import ReplyMsgBox from "../ReplyMsgBox";
import ImgCollection from "../ImgCollection";
import MsgFile from "../MsgFile";
import MessageSeparator from "../MessageSeparator";

function getParts(
  msg: string,
  id: number,
  mentions: { user: number; name: string; position_indexes: string[] }[]
) {
  if (!mentions?.length) return msg;
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const mentionRegex = new RegExp(
    mentions
      .map((item) => `@${item.name}`.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .join("|"),
    "g"
  );

  const urlMatches = msg.match(urlRegex)?.join("|");

  if (!urlMatches) return msg;

  let combinedRegex = "";

  if (mentions.length && urlMatches) {
    combinedRegex += `${mentionRegex.source}|${urlMatches}`;
  } else if (mentions.length) {
    combinedRegex += mentionRegex.source;
  } else if (urlMatches) {
    combinedRegex += urlMatches;
  }

  const parts = msg.split(new RegExp(`(${combinedRegex})`, "g"));

  return parts.map((part, index) => {
    if (urlRegex.test(part)) {
      return (
        <Text
          key={`${id}-url-${+index}`}
          fontSize={14}
          style={styles.link}
          onPress={() => Linking.openURL(part)}
        >
          {part}
        </Text>
      );
    }
    if (mentionRegex.test(part)) {
      return (
        <Text fontSize={14} key={`${id}-mention-${+index}`} style={styles.link}>
          {part}
        </Text>
      );
    }
    return part;
  });
}

Moment.locale("en");
export default function ChatLeftMsg({
  id,
  messageActionType,
  userImg,
  msg,
  time,
  imgsdata,
  name,
  files,
  direction,
  targetMsg,
  replyingTo,
  handleImgModal,
  topReacts,
  reactCount,
  handleChangeMessageReacts,
  mentions,
  myReact,
}: {
  id: number;
  messageActionType?: "add" | "indicator" | "edit" | "delete";
  userImg: any;
  msg: string;
  time: string;
  imgsdata?: string[];
  name: string;
  files?: string[];
  direction?: string;
  replyingTo?: ChatMessage;
  topReacts?: string[];
  reactCount?: number;
  handleChangeMessageReacts: (newMessageReacts: MessageReact[]) => void;
  targetMsg?: (paramObj: {
    isOpenReactedModal?: boolean;
    toggleReactCallBack?: (newReact: string | null) => void;
    currentReact?: string | null;
  }) => void;
  handleImgModal: (data: { url: string }[]) => void;
  mentions: { user: number; name: string; position_indexes: string[] }[];
  myReact?: string | null;
}) {
  const [getReacts] = useLazyGetReactsQuery();
  const [myCurrentReact, setMyCurrentReact] = useState(myReact || null);

  const viewMenu = () => {
    targetMsg?.({
      currentReact: myCurrentReact,
      toggleReactCallBack: (newReact: string | null) => {
        if (newReact === myCurrentReact) {
          setMyCurrentReact(null);
        } else {
          setMyCurrentReact(newReact);
        }
      },
    });
  };

  const viewReactionList = () => {
    getReacts(id)
      .unwrap()
      .then((res) => handleChangeMessageReacts(res));

    targetMsg?.({ isOpenReactedModal: true });
  };

  if (messageActionType === "indicator")
    return <MessageSeparator title={msg} />;

  return (
    <View style={direction === "from" ? styles.chatViewfrom : styles.chatView}>
      {!userImg ? (
        <View
          style={
            direction === "from" ? styles.userimgiconfrom : styles.userimgicon
          }
        >
          <Text fontSize={22} color="chatText">
            {name && name[0]}
          </Text>
        </View>
      ) : (
        <View style={styles.userimgLogo}>
          <Img source={userImg} style={styles.logo} />
        </View>
      )}
      <View style={styles.chatMainView}>
        {replyingTo && (
          <ReplyMsgBox
            id={replyingTo?.id ?? 0}
            name={replyingTo?.user_name ?? ""}
            msg={replyingTo?.text ?? ""}
            imgsdata={replyingTo.pictures}
            files={replyingTo.files}
            direction={direction}
          />
        )}
        <View
          style={
            direction === "from"
              ? styles.chatinnerViewFrom
              : styles.chatinnerView
          }
        >
          <View style={styles.msgHeader}>
            <Text fontSize={16} color="chatText">
              {name}
            </Text>

            <View style={styles.menuIconContainer}>
              <Icon
                color={Colors.chatText}
                name="more"
                size={25}
                onPress={viewMenu}
              />
            </View>
          </View>

          <Text fontSize={14} color="chatText" style={{ marginTop: 8 }}>
            {getParts(msg, id, mentions)}
          </Text>

          {!!imgsdata?.length && (
            <ImgCollection
              msgId={id}
              imgsdata={imgsdata}
              setModalImgs={(data) => handleImgModal(data)}
            />
          )}

          {!!files?.length &&
            files.map((file, index) => (
              <MsgFile key={`${id}No.${file}${index}`} file={file} />
            ))}

          <View style={styles.timeView}>
            <Text fontSize={14} color="chatText">
              {Moment(time).format("YYYY-MM-DD")} :{" "}
              {Moment(time).format("hh:mm")}
              {Number(Moment(time).format("HH")) > 12 ? "PM" : "AM"}
            </Text>
            <Image source={tickImg} style={styles.tick} />
          </View>
        </View>
        {reactCount ? (
          <View
            style={
              direction === "from"
                ? styles.reactsContainerFrom
                : styles.reactsContainer
            }
          >
            <TouchableOpacity
              style={styles.reactsView}
              onPress={viewReactionList}
            >
              {[...new Set(topReacts)].map((react) => {
                return <Text key={react}>{react}</Text>;
              })}
              <Text color="chatText">{reactCount}</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </View>
    </View>
  );
}
