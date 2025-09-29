import Text from "@/components/atoms/Text";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import { Link } from "expo-router";
import styles from "./styles";

export default function NotFoundPage() {
  return (
    <ScreenWrapper pageTitle="Oops!">
      <Text>This screen doesn't exist.</Text>
      <Link href="/" style={styles.link}>
        <Text>Go to home screen!</Text>
      </Link>
    </ScreenWrapper>
  );
}
