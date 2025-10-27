import { FlatList, View } from "react-native";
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

  const handleTouchableNavigation = (data: Membership) => {
    if (data.id)
      router.push({
        pathname: "/(drawer)/membership/[membershipId]",
        params: {
          membershipId: data.id,
          membershipDataJson: JSON.stringify(data),
        },
      });
  };

  const membershipGradientColors: Record<string, [string, string]> = {
    silver: ["#939BA9", "#3A3D43"],
    gold: ["#E9AF02", "#8C6801"],
    platinum: ["#B28F85", "#6B220C"],
    black: ["#000000", "#666666"],
    blue: ["#2668DA", "#163A7B"],
  };

  return (
    <View style={styles.container}>
      <FlatList
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.membershipsList}
        data={membershipTypesData?.results}
        renderItem={({ item, index }) => {
          return (
            <View key={`membership${index}`} style={styles.membershipCard}>
              <LinearGradient
                colors={
                  membershipGradientColors[item.name.toLowerCase()] || [
                    "#FFFFFF",
                    "#CCCCCC",
                  ]
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gradientLine}
              >
                <View style={styles.gradientLineInner} />
              </LinearGradient>

              <View style={styles.cardHeader}>
                <View style={styles.cardType}>
                  <Text
                    style={styles.goldenText}
                    fontSize={24}
                    lineHeight={36}
                    fontFamily="BigShoulders_600SemiBold"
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

              <Button
                title="Learn more"
                onPress={() => handleTouchableNavigation(item)}
                fontFamily="Poppins600"
                fontSize={16}
                color="Neutral0"
                buttonCustomStyle={styles.learnMore}
                borderColor={Colors.Secondary400}
              />
            </View>
          );
        }}
        showsHorizontalScrollIndicator
      />
    </View>
  );
}
