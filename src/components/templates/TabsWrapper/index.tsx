import { TabsWrapperProps } from "./types";
import styles from "./styles";
import {
  ComponentType,
  ReactNode,
  useCallback,
  useEffect,
  useState,
} from "react";
import { SceneMap, TabBarProps, TabView } from "react-native-tab-view";
import { TouchableOpacity, View } from "react-native";
import Metrics from "@/constants/Metrics";
import Text from "@/components/atoms/Text";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const renderTabBar = (props: TabBarProps<any>) => {
  const selectedTabIndex = props.navigationState.index;
  const translateX = useSharedValue(0);
  const animatedStyle = useAnimatedStyle(
    () => ({
      transform: [{ translateX: translateX.value }],
    }),
    []
  );

  const onJumbToOwnIndex = (pressedIndex: number) => {
    props.jumpTo(props.navigationState.routes[pressedIndex].key);
  };

  useEffect(() => {
    translateX.value = withTiming(
      (selectedTabIndex * Metrics.screenWidth) /
        props.navigationState.routes.length
    );
  }, [props.navigationState.index]);

  return (
    <View style={styles.tabBar}>
      {props.navigationState.routes.map((route, index) => {
        const isFocused = props.navigationState.index === index;

        return (
          <TouchableOpacity
            onPress={() => onJumbToOwnIndex(index)}
            key={route.key}
            style={styles.tabLabelContainer}
          >
            {index === 0 && (
              <Animated.View style={[styles.indicator, animatedStyle]} />
            )}
            <Text
              color={isFocused ? "Gold" : "Dark"}
              fontFamily={isFocused ? "font600" : "font400"}
              fontSize={14}
              numberOfLines={1}
            >
              {route.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default function TabsWrapper({ tabs }: TabsWrapperProps) {
  const [index, setIndex] = useState(0);
  const [routes] = useState(tabs);

  const createRoutes = useCallback(() => {
    const routeObject: { [key: string]: ComponentType<unknown> } = {};

    tabs.forEach((route) => {
      routeObject[route.key] = route.Screen;
    });

    return routeObject;
  }, []);

  const renderScene = SceneMap(createRoutes());

  return (
    <TabView
      navigationState={{ index, routes }}
      renderScene={renderScene}
      onIndexChange={setIndex}
      initialLayout={{ width: Metrics.screenWidth }}
      renderTabBar={renderTabBar}
    />
  );
}
