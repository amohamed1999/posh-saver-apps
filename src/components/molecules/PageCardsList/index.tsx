import { FlatList, TouchableOpacity, View } from "react-native";
import Text from "@/components/atoms/Text";
import Img from "@/components/atoms/Image";
import { useEffect, useState } from "react";
import { useIsFocused } from "@react-navigation/native";
import styles from "./styles";

export default function PageCardsList({ data }: { data: any }) {
  const [targetIndex, setTargetIndex] = useState<number | null>(null);
  const isFocused = useIsFocused();

  useEffect(() => {
    setTargetIndex(null);
  }, [isFocused]);

  return (
    <FlatList
      data={data}
      centerContent
      renderItem={({ item, index }) => {
        return (
          <TouchableOpacity
            key={`card${index}`}
            style={styles.flatListItem}
            onPress={() =>
              targetIndex === index
                ? setTargetIndex(null)
                : setTargetIndex(index)
            }
          >
            <View>
              <Img source={item.src} style={styles.sliderImage} />

              {targetIndex !== index && <View style={styles.overlay} />}
              {targetIndex === index && (
                <View style={styles.descriptionContainer}>
                  <Text fontSize={18} style={styles.overlayHeaderText}>
                    {item.overlayHeaderText}
                  </Text>
                  <Text fontSize={12} style={styles.overlayParagraph}>
                    {item.overlayParagraph}
                  </Text>
                </View>
              )}
            </View>
            {targetIndex !== index && (
              <Text fontSize={16} lineHeight={24} style={styles.sliderTitle} color="Neutral100">
                {item.title}
              </Text>
            )}
          </TouchableOpacity>
        );
      }}
    />
  );
}
