import { View } from "react-native";
import Text from "@/components/atoms/Text";
import Colors from "@/constants/Colors";
import Spacing from "@/constants/Spacing";
import { moderateScale } from "@/constants/Metrics";
import { StatusProps } from "./types";
import styles from "./styles";

export default function Status({ state, text, size = "small" }: StatusProps) {
  const sizes = {
    small: {
      circleSize: 6,
      paddingHorizontal: 4,
      paddingVertical: 0,
      paddingLeft: 7,
      gap: 5,
    },
    large: {
      circleSize: 8,
      paddingHorizontal: 8,
      paddingVertical: 3,
      paddingLeft: 12,
      gap: 8,
    },
  };

  const statusEnum: Record<
    StatusProps["state"],
    {
      bgColor: string;
      color: string;
      text: keyof typeof Colors;
    }
  > = {
    approved: {
      bgColor: Colors.Success100,
      color: Colors.Success900,
      text: "Success900",
    },
    rejected: {
      bgColor: Colors.Danger100,
      color: Colors.Danger700,
      text: "Danger700",
    },
    pending: {
      bgColor: Colors.Primary100,
      color: Colors.Primary700,
      text: "Primary700",
    },
  };

  return (
    <View
      style={[
        styles.container,
        {
          paddingHorizontal: moderateScale(sizes[size].paddingHorizontal),
          paddingVertical: moderateScale(sizes[size].paddingVertical),
          backgroundColor: statusEnum[state].bgColor,
          gap: moderateScale(sizes[size].gap),
          paddingLeft: moderateScale(sizes[size].paddingLeft),
        },
      ]}
    >
      <View
        style={{
          backgroundColor: statusEnum[state].color,
          width: moderateScale(sizes[size].circleSize),
          height: moderateScale(sizes[size].circleSize),
          borderRadius: Spacing.x2,
        }}
      />
      <Text
        fontWeight="600"
        fontSize={12}
        lineHeight={18}
        fontFamily="font600"
        color={statusEnum[state].text}
      >
        {text || state.charAt(0).toUpperCase() + state.slice(1)}
      </Text>
    </View>
  );
}
