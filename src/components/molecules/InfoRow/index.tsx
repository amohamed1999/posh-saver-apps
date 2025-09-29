import { View } from "react-native";
import Text from "@/components/atoms/Text";
import { InfoRowProps } from "./types";
import styles from "./styles";

export default function InfoRow({
  containerStyle,
  label,
  labelSize = 12,
  labelColor = "grey8A",
  labelFontType = "font400",
  value,
  valueSize = 12,
  valueColor = "headlineDark",
  valueFontType = "font600",
}: InfoRowProps) {
  return (
    <View style={[styles.container, containerStyle]}>
      <Text fontSize={labelSize} color={labelColor} fontFamily={labelFontType}>
        {label}
      </Text>

      <Text fontSize={valueSize} color={valueColor} fontFamily={valueFontType}>
        {value}
      </Text>
    </View>
  );
}
