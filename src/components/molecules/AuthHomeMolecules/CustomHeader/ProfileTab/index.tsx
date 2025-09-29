import Text from "@/components/atoms/Text";
import { View } from "react-native";
import Img from "@/components/atoms/Image";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "@/constants/Colors";
import { ProfileTabProps } from "./types";
import styles from "./styles";

export default function ProfileTab({
  img,
  name,
  membershipName,
}: ProfileTabProps) {
  const membershipColors: string[] =
    membershipName && Colors.EnumMembershipColors[membershipName]
      ? Colors.EnumMembershipColors[membershipName]
      : Colors.EnumMembershipColors.GOLD;
  return (
    <View style={styles.profileTabContainer}>
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        colors={membershipColors}
        style={styles.membershipContainer}
      >
        <Text fontSize={12}>{membershipName}</Text>
      </LinearGradient>
      {img ? (
        <Img
          source={img}
          containerStyle={styles.circleContainer}
          contentFit="cover"
          style={styles.innerCircle}
        />
      ) : (
        <View style={styles.circleContainer}>
          <View style={styles.innerCircle}>
            <Text fontWeight="700">{name}</Text>
          </View>
        </View>
      )}
    </View>
  );
}
