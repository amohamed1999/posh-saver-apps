import { StyleProp, TouchableOpacity, View, ViewStyle } from "react-native";
import Icon from "@/components/atoms/Icon";
import Colors from "@/constants/Colors";
import Text from "@/components/atoms/Text";
import { router, useLocalSearchParams } from "expo-router";
import CustomHeader from "../AuthHomeMolecules/CustomHeader";
import styles from "./styles";

export default function PageTitleHeader({
  showSecondaryHeader,
  customContainerStyle,
}: {
  showSecondaryHeader?: boolean;
  customContainerStyle?: StyleProp<ViewStyle>;
}) {
  const handleGoBack = () => router.back();
  const params = useLocalSearchParams();
  const { title } = params;
  return (
    <View style={customContainerStyle}>
      {showSecondaryHeader ? (
        <View style={styles.pageHeader}>
          {title !== "Profile" && (
            <TouchableOpacity onPress={handleGoBack} style={styles.ArrowIcon}>
              <Icon name="arrow-left" size={24} color={Colors.Dark100} />
            </TouchableOpacity>
          )}
          <View style={styles.headerTitle}>
            <Text
              fontSize={18}
              lineHeight={24}
              color="Dark100"
              fontFamily="Poppins700"
            >
              {title}
            </Text>
          </View>
        </View>
      ) : (
        <CustomHeader />
      )}
    </View>
  );
}
