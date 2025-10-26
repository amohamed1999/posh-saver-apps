import { FlatList, View, TouchableOpacity } from "react-native";
import Text from "@/components/atoms/Text";
import Img from "@/components/atoms/Image";
import Icon from "@/components/atoms/IconOld";
import { Link } from "expo-router";
import Colors from "@/constants/Colors";
import styles from "./styles";

export default function HomeSectionSlider({
  linkTitle,
  linkHref,
  data,
  from,
}: {
  data: any;
  linkTitle: string;
  linkHref: string;
  from?: string;
}) {
  return (
    <View>
      <Link href={`(drawer)/${linkHref}`} push style={styles.link} asChild>
        <TouchableOpacity style={styles.link}>
          <View style={styles.linkView}>
            <Text style={styles.linkTxt}>{linkTitle}</Text>
            <Icon name="arrow-right" size={24} color={Colors.Gold} />
          </View>
        </TouchableOpacity>
      </Link>
      <FlatList
        data={data}
        centerContent
        renderItem={({ item, index }) => {
          return (
            <View key={index}>
              {from === "membershipTypes" ? (
                <View style={styles.membershipView}>
                  <Img source={item.src} style={styles.membershipImage} />
                  <View style={styles.membershipTxtView}>
                    <Text fontSize={14} fontWeight={600} lineHeight={21}>
                      {item.name}
                    </Text>
                    <Text fontSize={12} fontWeight={400} lineHeight={18}>
                      {item.currency} {Number(item.price)} / year
                    </Text>
                  </View>
                </View>
              ) : (
                <View style={styles.flatListItem}>
                  <Img source={item.src} style={styles.sliderImage} />
                  <Text
                    fontSize={16}
                    lineHeight={24}
                    style={styles.sliderTitle}
                  >
                    {item.title}
                  </Text>
                </View>
              )}
            </View>
          );
        }}
        horizontal
        showsHorizontalScrollIndicator
      />
    </View>
  );
}
