import { useRef } from "react";
import { FlatList, View } from "react-native";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import howToBookDataPosh from "@/data/HowToBookData";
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
        data={howToBookDataPosh}
        centerContent
        renderItem={({ item, index }) => {
          return (
            <View key={index} style={styles.flatListIMaintem}>
              <View style={styles.flatListItem}>
                <View style={styles.flatListNumber}>
                  <Text
                    fontSize={18}
                    lineHeight={24}
                    fontFamily="Poppins400"
                    color="Primary300"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </Text>
                </View>
                <View style={styles.flatListtxt}>
                 
                  <Text
                    fontFamily="BigShouldersDisplay_600SemiBold"
                    fontSize={18}
                    lineHeight={27}
                    color="Dark100"
                    style={styles.flatListItemDescription}
                  >
                    {item?.title} ?
                  </Text>
                  <Text
                   fontFamily="Poppins400"
                    fontSize={12}
                    lineHeight={18}
                    color="Dark300"
                    style={styles.flatListItemDescription}
                  >
                    {item?.desc}
                  </Text>
                </View>
              </View>
              {index !== howToBookDataPosh.length - 1 && (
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
    </ScreenWrapper>
  );
}
