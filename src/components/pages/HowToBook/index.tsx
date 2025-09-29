import { useRef } from "react";
import { FlatList, View } from "react-native";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import HowToBookData from "@/data/HowToBookData";
import Text from "@/components/atoms/Text";
import Img from "@/components/atoms/Image";
import ArrowImg from "@/assets/images/Arrow 07.png";
import { router } from "expo-router";
import Button from "@/components/atoms/Button";
import styles from "./styles";

export default function HowToBook() {
  const flatListRef = useRef<FlatList>(null);

  return (
    <ScreenWrapper>
      <PageTitleHeader showSecondaryHeader />
      <FlatList
        style={styles.flatListContainer}
        ref={flatListRef}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        data={HowToBookData}
        centerContent
        renderItem={({ item, index }) => {
          return (
            <View key={index} style={styles.flatListIMaintem}>
              <View style={styles.flatListItem}>
                <View style={styles.flatListNumber}>
                  <Text
                    fontSize={18}
                    lineHeight={24}
                    fontWeight={400}
                    color="BrandBlue"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </Text>
                </View>
                <View style={styles.flatListtxt}>
                  <Text
                    fontFamily="playfair600"
                    fontSize={17}
                    lineHeight={27}
                    fontWeight={600}
                    style={styles.flatListItemDescription}
                  >
                    {item?.title} ?
                  </Text>
                  <Text
                    fontSize={12}
                    lineHeight={18}
                    fontWeight={300}
                    style={styles.flatListItemDescription}
                  >
                    {item?.desc}
                  </Text>
                </View>
              </View>
              {index !== HowToBookData.length - 1 && (
                <Img
                  contentFit="contain"
                  source={ArrowImg}
                  style={styles.flatListItemImage}
                />
              )}
            </View>
          );
        }}
      />
      <Button
        buttonCustomStyle={styles.nextBtn}
        lineHeight={19}
        onPress={() => router.push("/(drawer)")}
        title="Book Now"
      />
    </ScreenWrapper>
  );
}
