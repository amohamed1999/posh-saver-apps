import { Platform, Pressable, View } from "react-native";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import Colors from "@/constants/Colors";
import LOGO from "@/assets/images/logo.png";
import Img from "@/components/atoms/Image";
import useIsLoggedIn from "@/hooks/useIsLoggedIn";
import { usePathname } from "expo-router";
import Text from "@/components/atoms/Text";
import { useSelector } from "react-redux";
import { RootState } from "@/redux";
import Icon from "@/components/atoms/IconOld";
import {
  DrawerActions,
  ParamListBase,
  useNavigation,
} from "@react-navigation/native";
import styles from "./styles";

export default function CustomHeader() {
  const navigation = useNavigation<DrawerNavigationProp<ParamListBase>>();
  const path = usePathname();
  const { isLoggedIn } = useIsLoggedIn();

  const userData = useSelector((state: RootState) => state.auth.userData);

  return (
    <View style={styles.customHeaderContainer}>
      {isLoggedIn && path === "/profile" ? (
        <View style={styles.nameContainer}>
          <Text fontSize={12} style={styles.userName}>
            Hello {userData?.first_name} 👋
          </Text>
          <Text fontSize={22} lineHeight={30} style={styles.welcomeText}>
            Welcome back
          </Text>
        </View>
      ) : (
        <View style={styles.logoContainer}>
          <Img source={LOGO} style={styles.logo} />
        </View>
      )}
      <View>
        <Pressable
          style={styles.burgerBtn}
          accessible
          accessibilityRole="button"
          android_ripple={{ borderless: true }}
          onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
          hitSlop={Platform.select({
            ios: undefined,
            default: { top: 16, right: 16, bottom: 16, left: 16 },
          })}
        >
          <Icon name="menu" size={24} color={Colors.Gold} />
        </Pressable>
      </View>
    </View>
  );
}
