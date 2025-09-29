/* eslint-disable @typescript-eslint/no-explicit-any */
import { NativeStackNavigationOptions } from "@react-navigation/native-stack";
import { BottomTabNavigationOptions } from "@react-navigation/bottom-tabs";
import Metrics from "@/constants/Metrics";
import NavigationHeader from "@/components/organisms/Header";
import PopupHeader from "@/components/organisms/PopupHeader";
import { ParamListBase, RouteProp } from "@react-navigation/native";

export interface DefaultScreenOptionProps {
  route: RouteProp<ParamListBase, string>;
  navigation: any;
}

export default function getMainScreenOptions({
  route,
}: DefaultScreenOptionProps):
  | NativeStackNavigationOptions
  | BottomTabNavigationOptions {
  const params: { [key: string]: any } = route?.params || {};
  const {
    title,
    hasLogo,
    isBackArrowHidden,
    isPopupHeader,
    isRightComponentHidden,
  } = params;

  const DisplayedHeader = !isPopupHeader ? (
    <NavigationHeader
      title={title}
      hasBackArrow={!isBackArrowHidden}
      isRightComponentHidden={isRightComponentHidden}
      hasLogo={hasLogo}
    />
  ) : (
    <PopupHeader title={title} />
  );

  return {
    header: () => DisplayedHeader,
    tabBarShowLabel: false,
    tabBarStyle: {
      height: Metrics.bottomTabsHeight,
    },
  };
}
