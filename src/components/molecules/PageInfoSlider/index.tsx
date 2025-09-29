import { useRef, useState } from "react";
import { FlatList, View } from "react-native";
import Img from "@/components/atoms/Image";
import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";
import { usePathname } from "expo-router";
import Pagination from "../Pagination";
import styles from "./styles";

export default function PageInfoSlider({
  data,
  lastStepFn,
}: {
  data: {
    img: any;
    desc: string;
  }[];
  isNextBtn?: boolean;
  lastStepFn?: () => void;
}) {
  const [activePage, setActivePage] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const path = usePathname();

  return (
    <View style={styles.onBoardingSliderContainer}>
      <FlatList
        onViewableItemsChanged={({ viewableItems }) => {
          setActivePage(viewableItems[0]?.index ?? 0);
        }}
        ref={flatListRef}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        data={data}
        centerContent
        renderItem={({ item, index }) => {
          return (
            <View
              key={index}
              style={[
                styles.flatListItem,
                index === data.length - 1 && styles.spaceBottom,
              ]}
            >
              <Img
                contentFit={path === "/how-to-book" ? "contain" : undefined}
                source={item.img}
                style={styles.flatListItemImage}
              />
              <Text
                fontSize={12}
                lineHeight={18}
                fontWeight={500}
                style={styles.flatListItemDescription}
              >
                {item.desc}
              </Text>
            </View>
          );
        }}
        horizontal
        showsHorizontalScrollIndicator
        pagingEnabled
      />
      <View style={styles.dotsContainer}>
        <Pagination activePage={activePage} data={data || []} />
      </View>

      <Button
        buttonCustomStyle={styles.nextBtn}
        lineHeight={19}
        onPress={() => {
          if (activePage === data.length - 1) {
            lastStepFn?.(); // Calls lastStepFn if defined
          } else {
            flatListRef.current?.scrollToIndex({
              index: activePage + 1,
              animated: true,
              viewPosition: 0.5,
            });
          }
        }}
        title={activePage === data.length - 1 ? "Done" : "Next"}
      />
    </View>
  );
}
