import { Link } from "expo-router";
import Text from "@/components/atoms/Text";
import styles from "./styles";

export default function SkipBtn() {
  return (
    <Link href="/(drawer)" style={styles.skipBtn}>
      <Text color="White" fontSize={16} lineHeight={24} fontFamily="Poppins300">
        Skip
      </Text>
    </Link>
  );
}
