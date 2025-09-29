import { View } from "react-native";
import Text from "@/components/atoms/Text";
import Metrics from "@/constants/Metrics";
import { SectionTitleProps } from "./types";
import styles from "./styles";

export default function SectionTitle({
  customContainerStyle,
  i18nKey,
  isWithoutGeneralPadding = false,
}: SectionTitleProps) {
  const extraStyleForRemoveExtraPadding = isWithoutGeneralPadding
    ? {
        marginEnd: -Metrics.generalSpacingValue,
        marginStart: -Metrics.generalSpacingValue,
      }
    : {};

  return (
    <View
      style={[
        styles.container,
        extraStyleForRemoveExtraPadding,
        customContainerStyle,
      ]}
    >
      <Text fontSize={16} style={styles.title} i18nKey={i18nKey} />
    </View>
  );
}
