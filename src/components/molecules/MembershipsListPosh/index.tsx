import { FlatList, View, TouchableOpacity } from "react-native";
import { useGetMembershipTypesQuery } from "@/apis/services/memberships";
import Text from "@/components/atoms/Text";
import { useRouter } from "expo-router";
import { Membership } from "@/apis/types/memberships";
import styles from "./styles";
import { LinearGradient } from "expo-linear-gradient";
import Button from "@/components/atoms/Button";
import Colors from "@/constants/Colors";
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
      <FlatList
      showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.membershipsList}
        data={membershipTypesData?.results}
        renderItem={({ item, index }) => {
          return (
            <View key={`membership${index}`} style={styles.flatListItem}>
              <View style={styles.membershipCard}>
                <LinearGradient
                  colors={
                    item.name === "SILVER"
                      ? ["#939BA9", "#3A3D43"]
                      : item.name === "GOLD"
                        ? ["#E9AF02", "#8C6801"]
                        : item.name === "PLATINUM"
                          ? ["#B28F85", "#6B220C"]
                          : item.name === "BLACK"
                            ? ["#000000", "#666666"]
                            : item.name === "BLUE"
                              ? ["#2668DA", "#163A7B"]
                              : ["#FFFFFF", "#CCCCCC"]
                  }
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.gradientLine}
                />

                <View style={styles.cardHeader}>
                  <View style={styles.cardType}>
                    <Text
                      style={styles.goldenText}
                      fontSize={24}
                      lineHeight={36}
                      fontFamily="BigShouldersDisplay_600SemiBold"
                      color="Dark"
                    >
                      {item.name}
                    </Text>
                  </View>
                </View>

                <Text
                  fontSize={16}
                  fontWeight={600}
                  lineHeight={24}
                  fontFamily="Poppins500"
                  color="Primary300"
                >
                  Key Features:
                </Text>

                <View style={styles.BenefitsView}>
                  {item?.benefits.slice(0, 3).map((benefit, i) => (
                    <View key={i} style={styles.BenefitView}>
                      <View style={styles.circle}></View>
                      <Text
                        style={styles.BenifitTxt}
                        fontSize={14}
                        fontWeight={400}
                        fontFamily="Poppins400"
                        lineHeight={21}
                        color="Neutral800"
                      >
                        {parseFloat(String(benefit?.conditions[0]?.discount))}%
                        {benefit?.benefit}
                      </Text>
                    </View>
                  ))}
                </View>

                <Button title="Learn more"  onPress={() => handleTouchableNavigation(index, item)} fontFamily="Poppins600" fontSize={16} color="Neutral0" buttonCustomStyle={styles.learnMore} borderColor={Colors.Secondary400}/>
              </View>
            </View>
          );
        }}
        showsHorizontalScrollIndicator
      />
    </View>
  );
}