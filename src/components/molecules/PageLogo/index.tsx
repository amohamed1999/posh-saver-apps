import Img from "@/components/atoms/Image";
import { View } from "react-native";
import LOGO from "@/assets/images/logo.png";
import styles from "./styles";

export default function PageLogo() {
  return (
    <View style={styles.logoContainer}>
      <Img source={LOGO} style={styles.logo} />
    </View>
  );
}
