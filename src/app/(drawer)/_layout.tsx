/* eslint-disable react/no-unstable-nested-components */
import Icon from "@/components/atoms/IconOld";
import CustomDrawerHeader from "@/components/molecules/CustomHeader/CustomDrawerHeader";
import NotificationListnerContainer from "@/components/templates/NotificationListnerContainer";
import Colors from "@/constants/Colors";
import Spacing from "@/constants/Spacing";
import useIsLoggedIn from "@/hooks/useIsLoggedIn";
import useNetworkStatus from "@/hooks/useNetworkStatus";
import { setChatQueueStatus, setIsPrevPageChat } from "@/redux/appReducer";
import logoutHandler from "@/utils/logoutHandler";
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from "@react-navigation/drawer";
import { Href, router, usePathname } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { Key } from "react";
import { Platform, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useDispatch } from "react-redux";

const customDrawerItemsData: {
  href: Href;
  iconName: string;
  label: string;
}[] = [
  { href: "/profile", iconName: "home", label: "Home" },
  { href: "/profile/profile-page", iconName: "avatar", label: "Profile" },
  { href: "/profile/quotations", iconName: "quotations", label: "Quotations" },
  {
    href: "/profile/confirmations",
    iconName: "confirmations",
    label: "Confirmations",
  },
  {
    href: "/profile/my-wallet",
    iconName: "wallet",
    label: "Wallet",
  },
  {
    href: "/profile/chat",
    iconName: "chat",
    label: "Chat",
  },
  {
    href: "/profile/invoices",
    iconName: "quotations",
    label: "Invoives",
  },
];

function CustomDrawerIcon({
  name,
  focused,
  size = 16,
}: {
  name: string;
  focused: boolean;
  size?: number;
}) {
  return (
    <View
      style={{
        width: 24,
        height: 24,
        alignItems: "center",
        justifyContent: "center",
        marginRight: -12,
      }}
    >
      <Icon
        name={name}
        color={focused ? Colors.White : Colors.Gold}
        size={size}
      />
    </View>
  );
}

function CustomDrawerItem({
  href,
  iconName,
  label,
}: {
  href: Href;
  iconName: string;
  label: string;
}) {
  const dispatch = useDispatch();
  const path = usePathname();
  return (
    <DrawerItem
      style={{
        borderBlockEndColor: Colors.Gray,
        borderBottomWidth: 1,
        paddingHorizontal: Spacing.x4,
      }}
      labelStyle={{
        color: path === href ? Colors.White : Colors.Gold,
      }}
      icon={() => <CustomDrawerIcon name={iconName} focused={path === href} />}
      label={label}
      onPress={() => {
        router.push(href);

        if (label === "Chat") {
          dispatch(setIsPrevPageChat(true));
          dispatch(setChatQueueStatus("idle"));
        } else {
          dispatch(setIsPrevPageChat(true));
          dispatch(setChatQueueStatus("idle"));
        }
      }}
    />
  );
}

function CustomDrawerContent(props: DrawerContentComponentProps) {
  const { isLoggedIn } = useIsLoggedIn();

  const insets = useSafeAreaInsets();

  return (
    <DrawerContentScrollView
      {...props}
      style={{ backgroundColor: Colors.Primary300, marginTop: -insets.top }}
    >
      <View
        style={{
          borderBlockEndColor: Colors.Gray,
          borderBottomWidth: 1,
          marginHorizontal: Spacing.x4,
          paddingBottom: Spacing.x3,
        }}
      >
        <CustomDrawerHeader />
      </View>
      {isLoggedIn && (
        <View>
          {customDrawerItemsData.map(({ href, iconName, label }) => (
            <CustomDrawerItem
              key={href as Key}
              href={href}
              iconName={iconName}
              label={label}
            />
          ))}
        </View>
      )}
      <DrawerItemList {...props} />
      {isLoggedIn && (
        <View>
          <DrawerItem
            style={{
              borderBlockEndColor: Colors.Gray,
              borderBottomWidth: 1,
              paddingHorizontal: Spacing.x4,
            }}
            labelStyle={{
              color: Colors.Danger700,
            }}
            icon={() => (
              <View
                style={{
                  width: 24,
                  height: 24,
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: -12,
                }}
              >
                <Icon name="logout" color={Colors.Danger700} size={24} />
              </View>
            )}
            label="Logout"
            onPress={() => logoutHandler()}
          />
          <DrawerItem
            style={{
              borderBlockEndColor: Colors.Gray,
              borderBottomWidth: 1,
              paddingHorizontal: Spacing.x4,
            }}
            labelStyle={{
              color: Colors.Danger700,
            }}
            label="Delete My Account"
            onPress={() => router.push("/profile/delete-account")}
          />
        </View>
      )}
      {!isLoggedIn && (
        <DrawerItem
          style={{
            borderBlockEndColor: Colors.Gray,
            borderBottomWidth: 1,
            paddingHorizontal: Spacing.x4,
          }}
          labelStyle={{
            color: Colors.Gold,
          }}
          label="Login"
          onPress={() => router.push("/auth/login")}
        />
      )}
    </DrawerContentScrollView>
  );
}

export default function DrawerLayout() {
  useNetworkStatus();
  const { isLoggedIn } = useIsLoggedIn();
  return (
    <NotificationListnerContainer>
      <Drawer
        drawerContent={CustomDrawerContent}
        screenOptions={{
          headerShown: false,
          headerStatusBarHeight: 38,
          overlayColor: "transparent",
          drawerActiveBackgroundColor: "transparent",
          drawerInactiveBackgroundColor: "transparent",
          drawerHideStatusBarOnOpen: Platform.OS === "ios",
          drawerStyle: {
            width: "100%",
          },
          drawerPosition: "right",
          drawerContentStyle: {
            backgroundColor: Colors.Dark,
          },
          drawerItemStyle: {
            borderBlockEndColor: Colors.Gray,
            borderBottomWidth: 1,
            paddingHorizontal: Spacing.x4,
          },
          drawerActiveTintColor: Colors.White,
          drawerInactiveTintColor: Colors.Gold,
        }}
      >
        <Drawer.Screen
          name="index"
          initialParams={{
            title: "Home",
          }}
          options={{
            drawerItemStyle: {
              display: isLoggedIn ? "none" : undefined,
              borderBlockEndColor: Colors.Gray,
              borderBottomWidth: 1,
              paddingHorizontal: Spacing.x4,
            },
            drawerLabel: "Home",
          }}
        />

        <Drawer.Screen
          name="membership/[membershipId]"
          initialParams={{
            title: "Memberships Details",
          }}
          options={{
            drawerItemStyle: {
              display: "none",
            },
          }}
        />
        <Drawer.Screen
          name="discounted-products"
          initialParams={{
            title: "Discounted Products",
          }}
          options={{
            drawerLabel: "Discounted Products",
          }}
        />
        <Drawer.Screen
          name="luxury-products"
          initialParams={{
            title: "Luxury Products",
          }}
          options={{
            drawerLabel: "Luxury Products",
          }}
        />
        <Drawer.Screen
          name="membership/index"
          initialParams={{
            title: "Memberships",
          }}
          options={{
            drawerLabel: "Memberships",
          }}
        />
        <Drawer.Screen
          name="how-to-join"
          initialParams={{
            title: "How to join",
          }}
          options={{
            drawerLabel: "How to join",
          }}
        />
        <Drawer.Screen
          name="how-to-book"
          initialParams={{
            title: "How to book",
          }}
          options={{
            drawerLabel: "How to book",
          }}
        />
        <Drawer.Screen
          name="faqs"
          initialParams={{
            title: "FAQs",
          }}
          options={{
            drawerLabel: "FAQs",
          }}
        />
        <Drawer.Screen
          name="privacy-policy"
          initialParams={{
            title: "Privacy Policy",
          }}
          options={{
            drawerLabel: "Privacy Policy",
          }}
        />
        <Drawer.Screen
          name="terms-and-conditions"
          initialParams={{
            title: "Terms & Conditions",
          }}
          options={{
            drawerLabel: "Terms & Conditions",
          }}
        />
        <Drawer.Screen
          name="profile"
          options={{
            drawerItemStyle: { display: "none" },
          }}
        />
      </Drawer>
    </NotificationListnerContainer>
  );
}
