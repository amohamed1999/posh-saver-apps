/* eslint-disable react/no-unstable-nested-components */
import DomainUrl from "@/apis/Domain";
import Icon from "@/components/atoms/Icon";
import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";
import { RootState } from "@/redux";
import {
  setChatQueueStatus,
  setIsPrevPageChat,
  setNotificationIndactor,
} from "@/redux/appReducer";
import { Tabs } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import {
  BottomTabBarProps,
  BottomTabNavigationEventMap,
} from "@react-navigation/bottom-tabs";
import {
  NavigationHelpers,
  ParamListBase,
  RouteProp,
  TabNavigationState,
} from "@react-navigation/native";
// import CustomHeader from "@/components/molecules/AuthHomeMolecules/CustomHeader";
import Spacing from "@/constants/Spacing";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function CustomTabBarIcon({
  focused,
  iconName,
  title,
}: {
  focused: boolean;
  iconName: string;
  title: string | undefined;
  isNotification?: boolean;
}) {
  const { confirmation, quotation } = useSelector(
    (state: RootState) => state.app.notificationIndactor
  );

  return (
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
      }}
    >
      {((confirmation && title === "Confirmations") ||
        (quotation && title === "Quotations")) && (
        <View
          style={{
            position: "absolute",
            top: "-10%",
            left: "-10%",
            width: moderateScale(10),
            height: moderateScale(10),
            borderRadius: moderateScale(10),
            backgroundColor: Colors.Green,
          }}
        />
      )}
      <Icon
        size={moderateScale(24)}
        name={focused ? `${iconName}-filled` : iconName}
        color={focused ? Colors.DarkBlue : Colors.DarkGray}
      />
    </View>
  );
}

interface CustomRoute extends RouteProp<ParamListBase> {
  params: ParamListBase & {
    isHidden: boolean;
    title: string;
    iconName: string;
  };
}

function TabPress({
  state,
  navigation,
  route,
  index,
}: {
  state: TabNavigationState<ParamListBase>;
  navigation: NavigationHelpers<ParamListBase, BottomTabNavigationEventMap>;
  route: CustomRoute;
  index: number;
}) {
  const dispatch = useDispatch();

  const isFocused = state.index === index;

  const onPress = () => {
    const event = navigation.emit({
      type: "tabPress",
      target: route.key,
      canPreventDefault: true,
    });

    if (!isFocused && !event.defaultPrevented) {
      navigation.navigate(route.name);
    }

    if (route.name === "chat") {
      dispatch(setIsPrevPageChat(true));
      dispatch(setChatQueueStatus("idle"));
    } else {
      dispatch(setIsPrevPageChat(false));
      dispatch(setChatQueueStatus("idle"));
    }
  };

  if (route.params?.isHidden) return null;

  return (
    <TouchableOpacity
      onPress={onPress}
      key={route.key}
      style={{
        width: moderateScale(52),
        height: moderateScale(52),
        borderRadius: moderateScale(52),
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: isFocused ? Colors.Gold : "transparent",
      }}
    >
      <CustomTabBarIcon
        focused={isFocused}
        iconName={route.params.iconName ?? "home"}
        title={route.params?.title ?? "Home"}
      />
    </TouchableOpacity>
  );
}

function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        elevation: 5,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: Spacing.x2,
        backgroundColor: Colors.White,
        alignSelf: "center",
        padding: Spacing.x2,
        borderRadius: moderateScale(100),
        marginBottom: insets.bottom,
        marginTop: Spacing.x2,
      }}
    >
      {state.routes.map((route, index) => (
        <TabPress
          key={route.key}
          state={state}
          navigation={navigation}
          route={route as CustomRoute}
          index={index}
        />
      ))}
    </View>
  );
}

export default function ProfileLayout() {
  const dispatch = useDispatch();
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const userToken = useSelector((state: RootState) => state?.auth?.token);

  const initSocket = useCallback(() => {
    (async () => {
      const socketUrl = `wss://${
        DomainUrl.split("https://")[1]
      }/ws/unread-noti-indicator-server/?token=${userToken}`;

      const url = new WebSocket(socketUrl);
      setSocket(url);
    })();
  }, []);

  useEffect(() => {
    initSocket();

    // eslint-disable-next-line consistent-return
    return () => {
      socket?.close();
      setSocket(null);
    };
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.onopen = () => console.log("Connected to the Noti Indicator Socket");

    socket.onclose = () =>
      console.log(
        "Disconnected Noti Indicator Socket. Check internet or server."
      );

    socket.onerror = (e) => console.log("Noti Indicator Socket Err==>", e);

    socket.onmessage = (event: MessageEvent) => {
      const data: Record<
        "type",
        "offer" | "quotation" | "confirmation" | "chat"
      > = JSON.parse(event.data);
      console.log(data);
      dispatch(setNotificationIndactor({ [data.type]: true }));
    };
  }, [socket]);

  /**
   * Please note that this is a custom tab bar so the default options that you would pass to tab.screen are not in options but in initialParams because I could not read the options in the custom tabPress. So I had to handle them manually like hiding a tab and icons
   */
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tabs.Screen
        name="index"
        initialParams={{
          title: "Home",
          iconName: "home",
        }}
      />

      <Tabs.Screen
        name="notifications"
        initialParams={{
          title: "Notifications",
          iconName: "bell",
          isHidden: true,
        }}
        options={{
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="confirmations/index"
        initialParams={{
          title: "Confirmations",
          iconName: "confirmations",
        }}
        options={{
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="my-wallet"
        initialParams={{
          title: "My Wallet",
          iconName: "wallet",
        }}
        options={{
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="chat"
        initialParams={{
          title: "Chat",
          iconName: "chat",
          isHidden: false,
        }}
        options={{
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="quotations/index"
        initialParams={{
          title: "Quotations",
          iconName: "quotations",
          isHidden: true,
        }}
        options={{
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="confirmations/[confirmationId]"
        initialParams={{
          isHidden: true,
          title: "Details",
        }}
        options={{
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="quotations/[quotationId]"
        initialParams={{
          isHidden: true,
          title: "Details",
        }}
        options={{
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="quotations/payment-webview"
        initialParams={{
          isHidden: true,
        }}
        options={{
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="offers/[offerId]"
        initialParams={{
          isHidden: true,
        }}
        options={{
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="offers/index"
        initialParams={{
          isHidden: true,
        }}
        options={{
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="profile-details/index"
        initialParams={{
          title: "Account Details",
          isHidden: true,
        }}
        options={{
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="profile-details/Update_Mobile_Number"
        initialParams={{
          title: "UpdateMobileNumber",
          isHidden: true,
        }}
        options={{
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="profile-details/Update-Email-Address"
        initialParams={{
          title: "Update Email Address",
          isHidden: true,
        }}
        options={{
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="profile-details/Update-Name"
        initialParams={{
          title: "Update Email Address",
          isHidden: true,
        }}
        options={{
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="profile-page"
        initialParams={{
          title: "Profile",
          iconName: "profile",
          isHidden: false,
        }}
        options={{
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="delete-account"
        initialParams={{
          isHidden: true,
        }}
        options={{
          headerShown: false,
        }}
      />
    </Tabs>
  );
}
