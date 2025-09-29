import { FlatList, View, TouchableOpacity } from "react-native";
import Img from "@/components/atoms/Image";
import { useGetMembershipTypesQuery } from "@/apis/services/memberships";
import Text from "@/components/atoms/Text";
import { useRouter } from "expo-router";
import { Membership } from "@/apis/types/memberships";
import CheckImg from "@/assets/images/material-symbols_check.png";
import styles from "./styles";

export default function MembershipList() {
  const router = useRouter();
  const { data: membershipTypesData } = useGetMembershipTypesQuery({
    page_size: 10,
  });

  const handleTouchableNavigation = (idx: number, data: Membership) => {
    router.push({
      pathname: "/membership-details",
      params: {
        indx: idx,
        membershipId: data?.id,
        title: "Memberships Details",
      },
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.pageTitle}>
        <Text
          style={styles.goldenText}
          fontSize={24}
          fontWeight={600}
          lineHeight={36}
          fontFamily="playfair600"
          color="White"
        >
          Choose Your Membership
        </Text>
        <Text
          style={styles.goldenText}
          fontSize={14}
          fontWeight={300}
          lineHeight={21}
          color="White"
        >
          Select the plan that works best for you.
        </Text>
      </View>

      <FlatList
        contentContainerStyle={styles.membershipsList}
        data={membershipTypesData?.results}
        renderItem={({ item, index }) => {
          return (
            <View key={`membership${index}`} style={styles.flatListItem}>
              <View style={styles.membershipCard}>
                <View style={styles.cardHeader}>
                  <View style={styles.cardType}>
                    <Img
                      source={item.template_image}
                      style={styles.membershipImage}
                    />
                    <Text
                      style={styles.goldenText}
                      fontSize={16}
                      fontWeight={600}
                      lineHeight={24}
                      color="White"
                    >
                      {item.name}
                    </Text>
                  </View>
                  <Text
                    style={styles.goldenText}
                    fontSize={14}
                    fontWeight={600}
                    lineHeight={21}
                    color="White"
                  >
                    {item.currency} {item?.price} / year
                  </Text>
                </View>
                <Text
                  fontSize={12}
                  fontWeight={600}
                  lineHeight={18}
                  color="White"
                >
                  Benefits
                </Text>

                <View style={styles.BenefitsView}>
                  {item?.benefits.slice(0, 3).map((benefit) => (
                    <View style={styles.BenefitView}>
                      <Img source={CheckImg} style={styles.Check} />
                      <Text
                        style={styles.BenifitTxt}
                        fontSize={12}
                        fontWeight={400}
                        lineHeight={18}
                        color="Neutral400"
                      >
                        {}{" "}
                        {parseFloat(String(benefit?.conditions[0]?.discount))}%{" "}
                        {benefit?.benefit}
                      </Text>
                    </View>
                  ))}
                </View>

                <TouchableOpacity
                  onPress={() => {
                    handleTouchableNavigation(index, item);
                  }}
                  style={styles.lernMore}
                >
                  <Text
                    fontSize={12}
                    fontWeight={600}
                    lineHeight={18}
                    color="White"
                  >
                    Learn more
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
        showsHorizontalScrollIndicator
      />
    </View>
  );
}
