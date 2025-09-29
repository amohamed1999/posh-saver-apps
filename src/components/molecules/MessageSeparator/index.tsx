import { View } from "react-native";
import Text from "@/components/atoms/Text";
import styles from "./styles";

export default function MessageSeparator({ title }: { title?: string }) {
  return (
    <View style={styles.messageSeparatorContainer}>
      <Text fontSize={14} color="White" fontFamily="font600">
        {title}
      </Text>
    </View>
  );
}
