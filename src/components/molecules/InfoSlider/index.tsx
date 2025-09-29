import { useState } from "react";
import { FlatList, View } from "react-native";
import GlobalStyles from "@/constants/GlobalStyles";
import Img from "@/components/atoms/Image";
import Text from "@/components/atoms/Text";
import styles from "./styles";

interface PaginationProps {
  activePage: number;
  data: {
    img: any;
    desc: string;
  }[];
}

function Pagination({ activePage, data }: PaginationProps) {
  return (
    <View style={[GlobalStyles.row, styles.dotsContainer]}>
      {data.map((_, index) => (
        <View
          key={`bullet${+index}`}
          style={[
            styles.paginationDot,
            activePage === index && styles.activePaginationDot,
          ]}
        />
      ))}
    </View>
  );
}

export default function InfoSlider({
  data,
}: {
  data: {
    img: any;
    desc: string;
  }[];
}) {
  const [activePage, setActivePage] = useState(0);
  return (
    <View style={styles.onBoardingSliderContainer}>
      <FlatList
        onViewableItemsChanged={({ viewableItems }) => {
          setActivePage(viewableItems[0].index ?? 0);
        }}
        data={data}
        centerContent
        renderItem={({ item }) => {
          return (
            <View key={item.desc} style={styles.flatListItem}>
              <Img source={item.img} style={styles.flatListItemImage} />
              <View style={styles.flatListItemDescription}>
                {item.desc.split("\r\n").map((title, titleIndex) => (
                  <Text
                    key={title}
                    fontSize={titleIndex === 0 ? 20 : 12}
                    style={titleIndex === 0 ? styles.title1 : null}
                  >
                    {title}
                  </Text>
                ))}
              </View>
            </View>
          );
        }}
        horizontal
        showsHorizontalScrollIndicator
        pagingEnabled
      />
      <Pagination activePage={activePage} data={data} />
    </View>
  );
}
