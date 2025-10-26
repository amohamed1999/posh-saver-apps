import { TouchableOpacity, View } from "react-native";
import { DrawerToggleButton } from "@react-navigation/drawer";
import Colors from "@/constants/Colors";
import LOGO from "@/assets/images/logo.png";
import Img from "@/components/atoms/Image";
import Icon from "@/components/atoms/Icon";
import { router } from "expo-router";
import styles from "./styles";

export default function CustomDrawerHeader() {
  const handleGoBack = () => {
    router.back();
  };
  return (
    <View style={styles.customHeaderContainer}>
      <TouchableOpacity
        onPress={handleGoBack}
        style={styles.backButtonContainer}
      >
        <Icon color="Gold" name="arrowDown" size={24} rotate={-90} />
      </TouchableOpacity>
      <View style={styles.logoContainer}>
        <Img source={LOGO} style={styles.logo} />
      </View>
      <View>
        <DrawerToggleButton tintColor={Colors.Gold} />
      </View>
    </View>
  );
}
