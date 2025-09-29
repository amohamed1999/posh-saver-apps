import { Link } from "expo-router";
import Text from "@/components/atoms/Text";
import { useSelector } from "react-redux";
import useBiometricLogin from "@/hooks/useBiometricLogin";
import { RootState } from "@/redux";
import logoutHandler from "@/utils/logoutHandler";
import styles from "./styles";

export default function SkipBtn() {
  const token = useSelector((state: RootState) => state.auth.token);
  const { isBiometricSupported, isAuthenticated } = useBiometricLogin();

  return (
    <Link
      href="/(drawer)"
      style={styles.skipBtn}
      onPress={() => {
        if (token && isBiometricSupported && !isAuthenticated) {
          logoutHandler();
        }
      }}
    >
      <Text color="White" lineHeight={19}>
        Skip
      </Text>
    </Link>
  );
}
