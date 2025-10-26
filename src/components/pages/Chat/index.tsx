/* eslint-disable consistent-return */
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import {
  View,
  TouchableOpacity,
  Platform,
  ActivityIndicator,
  I18nManager,
  FlatList,
  Modal,
  NativeSyntheticEvent,
  NativeScrollEvent,
  AppState,
} from "react-native";
import { Ionicons, Entypo } from "@expo/vector-icons";
import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import * as ImagePicker from "expo-image-picker";
import ChatMsgDetails from "@/components/molecules/ChatMsgDetails";
import {
  useInitConversationMutation,
  useSendMessageMutation,
  useLazyGetConversationMessagesQuery,
  useToggleReactMutation,
  useLazyGetConversationsQuery,
} from "@/apis/services/chat";
import { useDispatch, useSelector } from "react-redux";
import * as DocumentPicker from "expo-document-picker";
import { RootState } from "@/redux";
import { useLazyGetUserInfoQuery } from "@/apis/services/auth";
import { router, useFocusEffect } from "expo-router";
import DomainUrl from "@/apis/Domain";
import Text from "@/components/atoms/Text";
import Icon from "@/components/atoms/IconOld";
import Colors from "@/constants/Colors";
import {
  ChatMessage,
  Conversation,
  MessageReact,
} from "@/apis/types/chatTypes";
import { PaginatedResponse } from "@/apis/types/general";
import {
  setChatQueueStatus,
  setNotificationIndactor,
} from "@/redux/appReducer";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import { useUpdateUnreadNotiIndicatorsMutation } from "@/apis/services/notifications";
import ImgCollection from "@/components/molecules/ImgCollection";
import ImageViewer from "react-native-image-zoom-viewer";
import Toast from "react-native-toast-message";
import { horizontalScale } from "@/constants/Metrics";
import MessageSeparator from "@/components/molecules/MessageSeparator";
import LoadingComponent from "@/components/atoms/LoadingComponent";
import { setUserInfo } from "@/redux/authReducer";
import { ScrollView } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";
// eslint-disable-next-line import/no-named-as-default
import MentionsInputCustom from "./MentionsInputCustom";
import styles from "./styles";

function SuggestedUsers(
  users: { id: string; name: string; avatar: string }[],
  addMentions: (user: any) => void
) {
  return (
    <ScrollView
      style={{
        position: "absolute",
        bottom: 50,
        left: 0,
        right: 0,
        maxHeight: 300,
        backgroundColor: Colors.chatMsgBgLeft,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
      }}
      keyboardShouldPersistTaps="handled"
    >
      {/* eslint-disable-next-line react/destructuring-assignment */}
      {users.map((user: any) => (
        <TouchableOpacity onPress={() => addMentions(user)}>
          <View key={user.id} style={styles.suggestedUserComponentStyle}>
            <Text color="chatText">{user.name}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

type TargetMsg = ChatMessage & {
  currentReact?: string;
  toggleReactCallBack?: (newReact: string | null) => void;
};

export default function Chat() {
  const insets = useSafeAreaInsets();

  const { isPrevPageChat, isNetworkConnect, chatQueueStatus } = useSelector(
    (state: RootState) => state.app
  );
  const dispatch = useDispatch();
  const [updateNotificationIndactor] = useUpdateUnreadNotiIndicatorsMutation();

  const [sendMessageValue, setsendMessageValue] = useState("");
  const [editValue, setEditValue] = useState("");
  const lastSentMsg = useRef<string | null>(null);

  const mentionList = useRef<
    { id: number; name: string; startPosition: number }[]
  >([]);

  const [attachmentLoader, setAttachmentLoader] = useState(false);
  const [ChatId, setChatId] = useState<number>(0);
  const [UserChat, setUserChat] = useState<
    PaginatedResponse<ChatMessage> | undefined
  >({ count: 0, next: null, pages_number: 0, previous: null, results: [] });

  const [imgUploadList, setImgUploadList] = useState<
    ImagePicker.ImagePickerAsset[] | null
  >(null);

  const [fileUploadList, setFileUploadList] = useState<
    DocumentPicker.DocumentPickerAsset[] | null
  >(null);

  const [targetMsg, setTargetMsg] = useState<TargetMsg | null>(null);

  const [targetAction, setTargetAction] = useState<
    "reply" | "edit" | "reactionList" | null
  >(null);

  const [imgCollectionModalData, setImgCollectionModalData] = useState<
    { url: string }[]
  >([]);

  const [isNewMsgIndicator, setIsNewMsgIndicator] = useState(false);
  const scrollToBottomBtnRef = useRef<TouchableOpacity | null>(null);
  const chatContainerRef = useRef<FlatList | null>(null);
  const offsetRef = useRef(0);
  const messageSeparatorIndex = useRef<number | null>(null);
  const unreadSeparatorRef = useRef(false);
  // const scrollToMentionRef = useRef<TouchableOpacity | null>(null);
  // const mentionsIds = useRef<number[]>([]);

  const [conversation, setConversations] = useState<
    PaginatedResponse<Conversation> | undefined
  >({ count: 0, next: null, pages_number: 0, previous: null, results: [] });

  const [getConversations] = useLazyGetConversationsQuery();
  const lastUnreadMsg = useMemo(() => {
    const unreadMsgsIndexs: number[] = [];
    UserChat?.results?.forEach((msg, index) => {
      if (msg.isUnread) {
        unreadMsgsIndexs.push(index);
      }
    });

    if (!unreadMsgsIndexs.length) return undefined;
    unreadMsgsIndexs.reverse();
    let lastMissingNumber = unreadMsgsIndexs[0];

    unreadMsgsIndexs.forEach((idxVal, index) => {
      if (
        index !== unreadMsgsIndexs.length - 1 &&
        idxVal - unreadMsgsIndexs[index + 1] > 1
      ) {
        lastMissingNumber = unreadMsgsIndexs[index + 1];
      }
    });
    unreadSeparatorRef.current = true;
    return lastMissingNumber;
  }, [UserChat?.results]);

  const [chatIsLoading, setChatIsLoading] = useState(true);
  const [StartChat] = useInitConversationMutation();
  const [sendMessageChat] = useSendMessageMutation();
  const sendMessageChatPromiseRef = useRef<ReturnType<
    typeof sendMessageChat
  > | null>(null);
  const userToken = useSelector((state: RootState) => state?.auth?.token);

  const user = useSelector((state: RootState) => state.auth.userData);
  const [getUserInfo] = useLazyGetUserInfoQuery();
  const [getMessages] = useLazyGetConversationMessagesQuery();

  const reactionIcons: string[] = ["❤", "👍", "😢", "😊", "😂", "🙏", "😲"];
  const [messageReacts, setMessageReacts] = useState<MessageReact[]>([]);
  const [toggleReact] = useToggleReactMutation();

  // INIT SOCKET
  const [socket, setSocket] = useState<WebSocket | null>(null);

  const initChatSocket = useCallback(() => {
    (async () => {
      socket?.close();
      setSocket(null);
      if (ChatId && userToken) {
        const url = new WebSocket(
          `wss://${
            DomainUrl.split("https://")[1]
          }/ws/socket-server/${ChatId}/?token=${userToken}`
        );
        setSocket(url);
      }
    })();
  }, [ChatId, userToken]);

  useFocusEffect(initChatSocket);

  // GETTING MESSAGES FROM SOCKET
  useEffect(() => {
    if (!socket) return;

    socket.onopen = () => {
      console.log("Connected to the server");
    };
    socket.onclose = () => {
      console.log("Disconnected. Check internet or server.");
    };
    socket.onerror = (e) => {
      console.log(e);
    };
    socket.onmessage = (e: MessageEvent) => {
      const atBottom = offsetRef.current < 150;
      const data: ChatMessage = JSON.parse(e.data);

      if (lastSentMsg.current) {
        const lastSentMsgItem = JSON.parse(lastSentMsg.current);
        if (data.text === lastSentMsgItem.text) lastSentMsg.current = null;
      }

      // const isMentionMe = data.mentions?.find(
      //   (mention) => mention.user === user?.id
      // );
      // if (!atBottom && isMentionMe) {
      //   mentionsIds.current.push(data.id ?? 0);
      //   scrollToMentionRef.current?.setNativeProps({
      //     style: styles.scrollToMentionBtn,
      //   });
      // }
      const addOrIndicatorCb = () => {
        if (
          chatQueueStatus !== "fulfilled" &&
          data.action_type === "indicator"
        ) {
          dispatch(setChatQueueStatus("fulfilled"));
        }

        if (data.action_type === "indicator" && data.text?.includes("closed")) {
          dispatch(setChatQueueStatus("idle"));
        }

        if (!atBottom) {
          data.isUnread = true;
          if (data.user !== user?.id) setIsNewMsgIndicator(true);
        }
        setUserChat((prevState) => ({
          ...prevState!,
          results: [data, ...prevState!.results],
        }));
      };

      const msgTarget = {
        add: addOrIndicatorCb,
        indicator: addOrIndicatorCb,
        edit: () => {
          setUserChat((prevState) => {
            const targetIndex = prevState!.results.findIndex(
              (msg) => msg.id === data.id
            );
            const before = prevState!.results.slice(0, targetIndex);
            const after = prevState!.results.slice(targetIndex + 1);
            return {
              ...prevState!,
              results: [...before, data, ...after],
            };
          });
        },
        delete: () => {
          setUserChat((prevState) => ({
            ...prevState!,
            results: prevState!.results.filter((msg) => msg.id !== data.id),
          }));
        },
      };

      if (data.action_type) msgTarget[data.action_type]();
    };

    // eslint-disable-next-line consistent-return
    return () => {
      socket?.close();
      setUserChat({
        count: 0,
        next: null,
        pages_number: 0,
        previous: null,
        results: [],
      });
      setConversations({
        count: 0,
        next: null,
        pages_number: 0,
        previous: null,
        results: [],
      });
      setChatIsLoading(true);
      scrollToBottomBtnRef.current?.setNativeProps({ style: styles.isHidden });
    };
  }, [socket]);

  useEffect(() => {
    if (chatQueueStatus !== "inqueue") return;
    const queueTimeout = setTimeout(() => {
      const data: ChatMessage = {
        id: Math.random(),
        action_type: "indicator",
        text: "Our team is working hard to get to you as soon as possible. We appreciate your patience!",
        chat: ChatId,
      };
      if (isNetworkConnect) {
        setUserChat((prevState) => ({
          ...prevState!,
          results: [data, ...prevState!.results],
        }));
      }
    }, 10000);

    return () => clearTimeout(queueTimeout);
  }, [chatQueueStatus]);

  const Send_Chat_Msg = async (requestData: any) => {
    setAttachmentLoader(true);

    sendMessageChatPromiseRef.current = sendMessageChat(requestData);

    try {
      await sendMessageChatPromiseRef.current.unwrap();
      setAttachmentLoader(false);
      sendMessageChatPromiseRef.current = null;
    } catch (err: any) {
      setAttachmentLoader(false);
      if (err.name === "AbortError") {
        Toast.show({
          type: "error",
          text1: "Upload Canceled!",
          visibilityTime: 3000,
        });
      }
    }
  };

  const openImagePicker = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Toast.show({
        type: "error",
        text1: "Permission denied to access media",
        text2: "Please allow access from app settings",
        visibilityTime: 3000,
      });
    } else {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 1,
        allowsMultipleSelection: true,
      });
      if (!result.canceled) {
        if (result.assets.length) {
          setImgUploadList(result.assets);
        }
      }
    }
  };

  const pickFile = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      multiple: true,
    });
    if (!result?.canceled) {
      if (result.assets.length) {
        setFileUploadList(result.assets);
      }
    }
  };

  const handleSendMessage = async () => {
    if (chatQueueStatus === "idle") dispatch(setChatQueueStatus("inqueue"));

    const prepareMentions = mentionList.current.reduce((acc, curr) => {
      // @ts-ignore
      const existingItem = acc.find((item) => item.id === curr.id);

      if (existingItem) {
        // @ts-ignore
        existingItem.user = curr.id;
        // @ts-ignore
        existingItem.position_indexes.push(
          `${curr.startPosition},${curr.startPosition + curr.name.length + 1}`
        );
      } else {
        // @ts-ignore
        acc.push({
          user: curr.id,
          name: curr.name,
          position_indexes: [
            `${curr.startPosition},${curr.startPosition + curr.name.length + 1}`,
          ],
        });
      }

      return acc;
    }, []);

    const mentions = prepareMentions.length ? prepareMentions : undefined;

    if (!imgUploadList && !fileUploadList && sendMessageValue.trim()) {
      const msg = JSON.stringify({
        text: sendMessageValue,
        action_type: "add",
        replying_to:
          targetAction === "reply" && targetMsg ? targetMsg?.id : undefined,
        mentions,
      });
      lastSentMsg.current = msg;
      socket?.send(msg);
    } else {
      const requestData: any = new FormData();
      requestData.append("chat", ChatId);
      requestData.append("action_type", "add");
      if (sendMessageValue) requestData.append("text", sendMessageValue);
      if (targetAction === "reply" && targetMsg?.id)
        requestData.append("replying_to", String(targetMsg?.id));

      if (imgUploadList?.length)
        imgUploadList?.forEach((asset) => {
          requestData.append("pictures", {
            uri:
              Platform.OS === "ios"
                ? asset.uri.replace("file://", "")
                : asset.uri,
            name: asset.fileName,
            type: asset.mimeType,
          });
        });

      if (fileUploadList?.length)
        fileUploadList?.forEach((asset) =>
          requestData.append("files", {
            uri:
              Platform.OS === "ios"
                ? asset.uri.replace("file://", "")
                : asset.uri,
            name: asset.name,
            type: asset.mimeType,
          })
        );

      if (mentions?.length) {
        requestData.append("mentions", JSON.stringify(mentions));
      }

      if (
        (sendMessageValue.trim() && targetMsg && targetAction === "reply") ||
        sendMessageValue.trim() ||
        imgUploadList?.length ||
        fileUploadList?.length
      ) {
        await Send_Chat_Msg(requestData);
      }
    }

    setsendMessageValue("");
    setImgUploadList(null);
    setFileUploadList(null);
    setTargetMsg(null);
    setTargetAction(null);
    mentionList.current = [];
  };

  const start_new_chat = () => {
    StartChat()
      .unwrap()
      .then((res) => {
        if (res?.id) {
          setChatId(res?.id);
        }
      })
      .catch((err: any) => {
        console.log("msgSentErr2", err);
      });
  };

  useEffect(() => {
    start_new_chat();
  }, []);

  const loadChatData = useCallback(() => {
    if (!ChatId) return;

    setChatIsLoading(true);
    getUserInfo()
      .unwrap()
      .then((userItem) => {
        dispatch(setUserInfo(userItem));

        getConversations()
          .unwrap()
          .then((res) => {
            setConversations(res);

            // mentionsIds.current = [
            //   ...(res.results[0]?.mentioned_messages ?? []),
            // ];
            // if (res.results[0]?.mentioned_messages?.length)
            //   scrollToMentionRef.current?.setNativeProps({
            //     style: styles.scrollToMentionBtn,
            //   });
          })
          .then(() => {
            getMessages(ChatId)
              .unwrap()
              .then((res) => {
                setUserChat(res);
                setChatIsLoading(false);
                updateNotificationIndactor({ chat: false })
                  .unwrap()
                  .then(() => {
                    dispatch(setNotificationIndactor({ chat: false }));
                  });
              })
              .catch((err: any) => {
                console.log("UseFocusEffect", err);
              });
          });
      });
  }, [ChatId]);

  // This to force refetch data if there are new msgs when user focus on other screens then returns to chat again
  useFocusEffect(loadChatData);

  const handleEditMessage = () => {
    socket?.send(
      JSON.stringify({
        text: editValue,
        action_type: "edit",
        id: targetMsg?.id,
      })
    );
    setEditValue("");
    setTargetMsg(null);
    setTargetAction(null);
  };

  const handleDeleteMessage = () => {
    socket?.send(
      JSON.stringify({
        action_type: "delete",
        id: targetMsg?.id,
      })
    );
    setTargetMsg(null);
  };

  const Options: (
    | { iconName: string; label: string; onPress: () => void }
    | undefined
  )[] = [
    {
      iconName: "undo",
      label: "Reply",
      onPress: () => setTargetAction("reply"),
    },
    targetMsg?.user === user?.id && !targetMsg?.mentions?.length
      ? {
          iconName: "edit1",
          label: "Edit",
          onPress: () => {
            setEditValue(targetMsg?.text ?? "");
            setTargetAction("edit");
          },
        }
      : undefined,
    targetMsg?.user === user?.id
      ? {
          iconName: "delete",
          label: "Delete",
          onPress: handleDeleteMessage,
        }
      : undefined,
  ];

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset } = e.nativeEvent;
    offsetRef.current = contentOffset.y;
    const atBottom = contentOffset.y <= 150;

    if (atBottom) {
      scrollToBottomBtnRef.current?.setNativeProps({ style: styles.isHidden });
      if (isNewMsgIndicator) setIsNewMsgIndicator(false);
    } else {
      scrollToBottomBtnRef.current?.setNativeProps({
        style: styles.scrollToBottomBtn,
      });
    }
  };

  const scrollToBottom = () => {
    if (!chatContainerRef.current) return;
    if (unreadSeparatorRef.current && lastUnreadMsg) {
      chatContainerRef.current.scrollToIndex({
        index: lastUnreadMsg - 2 > 0 ? lastUnreadMsg - 2 : 0,
      });
      unreadSeparatorRef.current = false;
      setIsNewMsgIndicator(false);
    } else {
      chatContainerRef.current?.scrollToOffset({ offset: 0 });
    }
  };

  const scrollToIndex = (messageIndex: number) => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollToIndex({
        index: messageIndex || 1,
        animated: false,
      });
    }
  };

  useEffect(() => {
    if (!UserChat?.results.length) return;
    setTimeout(() => {
      if (messageSeparatorIndex.current !== null) {
        scrollToIndex(messageSeparatorIndex.current || 1);
      }
    }, 300);
  }, [messageSeparatorIndex.current]);

  const handleCloseModal = () => {
    setTargetAction(null);
    setTargetMsg(null);
    setMessageReacts([]);
  };

  // const handleScrollToMention = () => {
  //   if (mentionsIds.current.length) {
  //     let targetIndex = -1;
  //     UserChat?.results.forEach((message, index) => {
  //       if (message.id === mentionsIds.current[0]) {
  //         targetIndex = index;
  //       }
  //     });
  //     if (targetIndex !== -1) {
  //       chatContainerRef.current?.scrollToIndex({
  //         index: targetIndex,
  //         animated: true,
  //       });
  //       mentionsIds.current = mentionsIds.current.slice(1);
  //     }
  //   }
  //   if (!mentionsIds.current.length) {
  //     scrollToMentionRef.current?.setNativeProps({
  //       style: styles.isHidden,
  //     });
  //   }
  // };

  const connectChat = () => {
    router.replace("/(drawer)/profile");
    router.replace("/(drawer)/profile/chat");
  };

  const appState = useRef(AppState.currentState);
  useEffect(() => {
    if (!isPrevPageChat) return;

    const subscription = AppState.addEventListener("change", (nextAppState) => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === "active"
      ) {
        connectChat();
      }

      appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, [isPrevPageChat]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!lastSentMsg.current) return;
      const ParsedMsg = JSON.parse(lastSentMsg.current ?? "");

      if (
        socket &&
        lastSentMsg.current &&
        !UserChat?.results
          ?.slice(0, 9)
          ?.find((msg) => msg.text === ParsedMsg.text)
      ) {
        socket.send(lastSentMsg.current);
        lastSentMsg.current = null;
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [UserChat?.results.length, socket]);

  const refresh = () => {
    loadChatData();

    if (ChatId && userToken) {
      const url = new WebSocket(
        `wss://${
          DomainUrl.split("https://")[1]
        }/ws/socket-server/${ChatId}/?token=${userToken}`
      );
      setSocket(url);
    }
  };

  useEffect(() => {
    if (isNetworkConnect && socket?.readyState === 3) {
      refresh();
    }
  }, [isNetworkConnect, socket?.readyState]);

  const handleCancelUpload = () => {
    sendMessageChatPromiseRef.current?.abort();
    setTargetAction(null);
    setTargetMsg(null);
    setImgUploadList(null);
    setFileUploadList(null);
    sendMessageChatPromiseRef.current = null;
  };

  return (
    <>
      <View style={styles.header}>
        <PageTitleHeader showSecondaryHeader />
      </View>

      {!isNetworkConnect ? (
        <View
          style={{ backgroundColor: Colors.Danger700, paddingVertical: 10 }}
        >
          <Text style={{ textAlign: "center", color: Colors.White }}>
            Disconnected check network connection
          </Text>
        </View>
      ) : socket?.readyState === 3 ? (
        <View
          style={{ backgroundColor: Colors.Danger700, paddingVertical: 10 }}
        >
          <Text style={{ textAlign: "center", color: Colors.White }}>
            Could not connect to server. Please check network connection and
            reload the app.
          </Text>
        </View>
      ) : null}
      <ScreenWrapper
        customOffset={Platform.select({ android: 0, ios: insets.top + 20 })}
        customStyle={styles.container}
      >
        <FlatList
          ref={chatContainerRef}
          refreshing={chatIsLoading}
          onRefresh={refresh}
          data={UserChat?.results}
          maintainVisibleContentPosition={{
            minIndexForVisible: 0,
            autoscrollToTopThreshold: 150,
          }}
          inverted
          keyExtractor={(item) => `${item?.user}${item?.user_name}${item?.id}`}
          onScroll={(e) => handleScroll(e)}
          onScrollToIndexFailed={(info) => {
            console.log(info);
          }}
          renderItem={({ item, index }) => {
            const isShowMessageSeperator =
              (user?.last_read_message === item.id &&
                user?.unread_count !== 0) ||
              lastUnreadMsg === index - 1;

            if (
              isShowMessageSeperator &&
              !isNewMsgIndicator &&
              user?.last_read_message === item.id &&
              user?.unread_count !== 0
            ) {
              messageSeparatorIndex.current = index - 3 < 0 ? 0 : index - 3;
            }

            return (
              <View
                style={{
                  marginHorizontal: 2,
                  marginVertical: 10,
                  display: "flex",
                  gap: 20,
                }}
                key={item.id}
              >
                <ChatMsgDetails
                  id={item?.id ?? 0}
                  messageActionType={item?.action_type}
                  userImg={undefined}
                  name={item?.user_name ?? ""}
                  msg={item?.text ?? ""}
                  time={item?.created_at ?? ""}
                  imgsdata={item?.pictures}
                  files={item?.files}
                  direction={item.user === user?.id ? "from" : "to"}
                  targetMsg={(paramObj: {
                    isOpenReactedModal?: boolean;
                    toggleReactCallBack?: (newReact: string | null) => void;
                    currentReact?: string | null;
                  }) => {
                    const {
                      isOpenReactedModal,
                      toggleReactCallBack,
                      currentReact,
                    } = paramObj;

                    const customMsgObj: TargetMsg = {
                      ...item,
                      // @ts-ignore
                      currentReact,
                      toggleReactCallBack,
                    };

                    setTargetMsg(customMsgObj);
                    if (targetAction === "reply") {
                      setTargetAction(null);
                    }
                    if (isOpenReactedModal) {
                      setTargetAction("reactionList");
                    }
                  }}
                  replyingTo={item.replying_to as ChatMessage}
                  handleImgModal={(data) => setImgCollectionModalData(data)}
                  reactCount={item.reactions_count}
                  topReacts={item.top_reacts}
                  handleChangeMessageReacts={(newMessageReacts) =>
                    setMessageReacts(newMessageReacts)
                  }
                  // @ts-ignore
                  mentions={item.mentions}
                  myReact={item.my_react}
                />
                {isShowMessageSeperator && (
                  <View style={styles.messageSeparatorContainer}>
                    <MessageSeparator title="Unread Messages" />
                  </View>
                )}
              </View>
            );
          }}
          onEndReachedThreshold={0.8}
          ListHeaderComponentStyle={{
            paddingBottom: 20,
          }}
        />

        <View style={{ gap: 10 }}>
          {((targetAction === "reply" && targetMsg) ||
            imgUploadList ||
            fileUploadList) && (
            <View style={styles.ReplyView}>
              <View style={{ gap: 10 }}>
                {targetMsg && (
                  <View>
                    <Text fontSize={14} style={{ color: "#999999" }}>
                      Replying To
                    </Text>

                    {targetMsg?.text && (
                      <Text fontSize={16} color="White">
                        {targetMsg.text?.length > 15
                          ? `${targetMsg.text.substring(0, 15)}...`
                          : targetMsg.text}
                      </Text>
                    )}
                    {!!targetMsg?.pictures?.length && (
                      <View style={{ maxWidth: horizontalScale(220) }}>
                        <ImgCollection
                          imgsdata={targetMsg.pictures}
                          fromReply
                        />
                      </View>
                    )}

                    {!!targetMsg?.files?.length &&
                      targetMsg?.files?.map((file, index) => (
                        <Text
                          key={`edit${targetMsg.id}No.${file}${index}`}
                          fontSize={14}
                          style={{ color: "#999999" }}
                        >
                          {file?.split("/").at(-1)}
                        </Text>
                      ))}
                  </View>
                )}
                {(imgUploadList || fileUploadList) && (
                  <View>
                    <Text fontSize={14} style={{ color: "#999999" }}>
                      Attachments
                    </Text>
                    {!!imgUploadList?.length && (
                      <View style={{ maxWidth: horizontalScale(220) }}>
                        <ImgCollection
                          imgsdata={imgUploadList.map((img) => img.uri)}
                          fromReply
                        />
                      </View>
                    )}

                    {!!fileUploadList?.length &&
                      fileUploadList?.map((file, index) => (
                        <Text
                          key={`upload${file.name}${index}`}
                          fontSize={14}
                          style={{ color: "#999999" }}
                        >
                          {file.name}
                        </Text>
                      ))}
                  </View>
                )}
              </View>

              <Entypo
                name="cross"
                size={20}
                color={Colors.Dark}
                onPress={handleCancelUpload}
              />
            </View>
          )}

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 10,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                flex: 1,
                backgroundColor: Colors.White,
                padding: 5,
                borderRadius: 50,
                alignItems: "center",
                shadowColor: "#000",
                shadowOffset: {
                  width: 0,
                  height: 2,
                },
                shadowOpacity: 0.1,
                paddingHorizontal: 15,
                paddingVertical: 10,
                gap: 10,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  maxHeight: 70,
                  flex: 1,
                }}
              >
                <MentionsInputCustom
                  multiline
                  value={sendMessageValue}
                  onTextChange={(x: string) => {
                    setsendMessageValue(x);
                  }}
                  onMarkdownChange={() => {}}
                  onFocusStateChange={() => {}}
                  mentionStyle={styles.mentionStyle}
                  users={conversation?.results?.[0]?.agents || []}
                  suggestedUsersComponent={SuggestedUsers}
                  placeholder="Type here"
                  placeholderTextColor="#999999"
                  numberOfLines={1}
                  textAlign={I18nManager.isRTL ? "right" : "left"}
                  getMentions={(mentions: any) => {
                    mentionList.current = mentions;
                  }}
                />
              </View>
              {attachmentLoader ? (
                <ActivityIndicator size="small" color={Colors.chatSend} />
              ) : (
                // @ts-ignore
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 20,
                  }}
                >
                  <Entypo
                    name="image"
                    style={styles.attachIcon}
                    onPress={openImagePicker}
                  />
                  <Entypo
                    name="attachment"
                    style={styles.attachIcon}
                    onPress={pickFile}
                  />
                </View>
              )}
            </View>
            <TouchableOpacity
              style={{
                height: 40,
                width: 40,
                borderRadius: 20,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: Colors.chatSend,
              }}
              onPress={handleSendMessage}
              disabled={attachmentLoader}
            >
              <Ionicons name="send" style={styles.sendIcon} />
            </TouchableOpacity>

            <View style={styles.scrollContainer}>
              {/* <TouchableOpacity
              style={styles.isHidden}
              ref={scrollToMentionRef}
              onPress={handleScrollToMention}
            >
              <Text>@</Text>
            </TouchableOpacity> */}

              <TouchableOpacity
                style={styles.isHidden}
                ref={scrollToBottomBtnRef}
                onPress={scrollToBottom}
              >
                <Icon
                  name="arrow-left"
                  style={styles.arrowDownIcon}
                  color={Colors.White}
                  size={20}
                />

                {isNewMsgIndicator && <View style={styles.newMsgIndicator} />}
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <Modal
          visible={!!targetMsg && targetAction !== "reply"}
          transparent
          onRequestClose={() => {
            setTargetAction(null);
            setTargetMsg(null);
          }}
          animationType="slide"
        >
          {targetAction === "edit" ? (
            <View
              style={{
                backgroundColor: "black",
                width: "auto",
                height: "100%",
                opacity: 0.8,
                justifyContent: "center",
                alignItems: "center",
                marginTop: Platform.select({
                  ios: insets.top,
                  android: undefined,
                }),
              }}
            >
              <Icon
                style={styles.modalCloseIcon}
                color={Colors.White}
                name="Cancel"
                size={24}
                onPress={handleCloseModal}
              />
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  height: "auto",
                  maxHeight: 130,
                  marginTop: 50,
                  backgroundColor: "gray",
                  padding: 20,
                  borderRadius: 40,
                }}
              >
                <MentionsInputCustom
                  multiline
                  value={editValue}
                  onTextChange={(x: string) => {
                    setEditValue(x);
                  }}
                  onMarkdownChange={() => {}}
                  onFocusStateChange={() => {}}
                  mentionStyle={styles.mentionStyle}
                  users={conversation?.results?.[0]?.agents || []}
                  suggestedUsersComponent={SuggestedUsers}
                  placeholder="Type here"
                  placeholderTextColor="#999999"
                  numberOfLines={1}
                  textAlign={I18nManager.isRTL ? "right" : "left"}
                  getMentions={(mentions: any) => {
                    mentionList.current = mentions;
                  }}
                />

                <TouchableOpacity onPress={handleEditMessage}>
                  <Ionicons name="send" style={styles.sendIcon} />
                </TouchableOpacity>
              </View>
            </View>
          ) : targetAction === "reactionList" ? (
            <View
              style={{
                backgroundColor: "black",
                width: "auto",
                height: "100%",
                opacity: 0.8,
                justifyContent: "center",
                alignItems: "center",
                marginTop: Platform.select({
                  ios: insets.top,
                  android: undefined,
                }),
              }}
            >
              <Icon
                style={styles.modalCloseIcon}
                color={Colors.White}
                name="Cancel"
                size={24}
                onPress={handleCloseModal}
              />
              {messageReacts.length ? (
                <FlatList
                  contentContainerStyle={{
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 12,
                    marginVertical: "auto",
                  }}
                  data={messageReacts}
                  keyExtractor={(item) => `${item?.id}`}
                  renderItem={({ item }) => {
                    return (
                      <View style={styles.reactionRow}>
                        <View style={styles.userInfo}>
                          <View style={styles.userAvatar}>
                            <Text>{item.name?.[0]?.toUpperCase()}</Text>
                          </View>
                          <Text style={{ fontSize: 20 }}>{item.name}</Text>
                        </View>
                        <Text style={{ fontSize: 20 }}>{item.react}</Text>
                      </View>
                    );
                  }}
                  onEndReachedThreshold={0.8}
                />
              ) : (
                <LoadingComponent />
              )}
            </View>
          ) : (
            <View
              style={{
                backgroundColor: "black",
                width: "auto",
                height: "100%",
                opacity: 0.8,
                justifyContent: "center",
                alignItems: "center",
                marginTop: Platform.select({
                  ios: insets.top,
                  android: undefined,
                }),
              }}
            >
              <Icon
                style={styles.modalCloseIcon}
                color={Colors.White}
                name="Cancel"
                size={24}
                onPress={handleCloseModal}
              />
              {Options.map((item) => {
                if (!item) return;
                return (
                  <TouchableOpacity
                    key={item?.iconName}
                    onPress={item?.onPress}
                    style={styles.MoreOptions}
                  >
                    <Icon
                      color={Colors.White}
                      name={item?.iconName}
                      size={30}
                    />
                    <Text fontSize={24} color="White">
                      {item?.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
              <View style={styles.reactsView}>
                {reactionIcons.map((react) => {
                  return (
                    <TouchableOpacity
                      key={`reactionIcons-${react}`}
                      style={
                        targetMsg?.currentReact === react
                          ? styles.isReacted
                          : null
                      }
                      onPress={() => {
                        toggleReact({ react, message: targetMsg?.id ?? 0 })
                          .unwrap()
                          .then(() => {
                            targetMsg?.toggleReactCallBack?.(react);
                          });
                        setTargetAction(null);
                        setTargetMsg(null);
                      }}
                    >
                      <Text fontSize={25}>{react}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}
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
    </>
  );
}
