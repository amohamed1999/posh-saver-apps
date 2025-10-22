import { memo, useState } from "react";
import { FlatList, Platform, TouchableOpacity, View } from "react-native";
import Text from "@/components/atoms/Text";
import Img from "@/components/atoms/Image";
import { Link } from "expo-router";
import { Offer } from "@/apis/types/offers";
import { moderateScale } from "@/constants/Metrics";
import Pagination from "../../Pagination";
import styles from "./styles";

const SeparatorComponent = memo(() => {
  return <View style={styles.separator} />;
});

export default function OffersSectionSlider({
  data,
}: {
  data?: Offer[];
  linkTitle: string;
}) {
  const [activePage, setActivePage] = useState(0);

  return (
    <View style={styles.container}>
      <FlatList
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
        onViewableItemsChanged={({ viewableItems }) => {
          setActivePage(viewableItems[0]?.index ?? 0);
        }}
        snapToInterval={Platform.select({
          android: undefined,
          ios: moderateScale(351),
        })}
        ItemSeparatorComponent={SeparatorComponent}
        snapToAlignment="center"
        data={data || []}
        centerContent
        renderItem={({ item, index }) => {
          return (
            <View
              key={index}
              style={[
                styles.flatListItem,
                activePage === index && styles.activeFlatListItem,
              ]}
            >
              <Img
                source={item.image}
                style={[
                  styles.sliderImage,
                  activePage === index && styles.activeFlatListItem,
                ]}
              />
              {item.title && (
                <View
                  style={[
                    styles.DarkOverlay,
                    activePage === index && styles.activeFlatListItem,
                  ]}
                />
              )}
              <View style={styles.sliderTitleContainer}>
                <View style={styles.sliderTitle}>
                  <Text
                    fontSize={28}
                    lineHeight={42}
                    fontFamily="BigShoulders_600SemiBold"
                    color="Neutral100"
                  >
                    {item.title}
                  </Text>
                </View>
                {item.slug && (
                  <Link href={`/profile/offers/${item.slug}`} asChild>
                    <TouchableOpacity style={styles.learnMoreBtn}>
                      <Text
                        fontFamily="Poppins400"
                        fontWeight={400}
                        fontSize={12}
                        lineHeight={18}
                        color="Primary300"
                      >
                        Learn More
                      </Text>
                    </TouchableOpacity>
                  </Link>
                )}
              </View>
            </View>
          );
        }}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
      />
      <Pagination activePage={activePage} data={data || []} />
    </View>
  );
}
