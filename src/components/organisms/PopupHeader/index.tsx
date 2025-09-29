import { SimpleLineIcons } from "@expo/vector-icons";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { getStatusBarHeight } from "react-native-status-bar-height";
import { useNavigation } from "@react-navigation/native";
import Colors from "@/constants/Colors";
import Text from "@/components/atoms/Text";
import Spacing from "@/constants/Spacing";

const styles = StyleSheet.create({
  headerStyle: {
    alignItems: "center",
    backgroundColor: Colors.White,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.x4,
    paddingTop: getStatusBarHeight(),
  },
  spacing: {
    marginStart: -Spacing.x4,
    padding: Spacing.x4,
  },
});

export default function PopupHeader({ title = "" }) {
  const navigation = useNavigation();

  const CloseButtonMarkup = (
    <SimpleLineIcons name="close" size={18} color={Colors.dark} />
  );

  return (
    <View style={styles.headerStyle}>
      {/* CENTER COMPONENT */}
      {!!title && (
        <View>
          <Text fontSize={18} color="primary" fontFamily="font500">
            {title}
          </Text>
        </View>
      )}

      {/* CLOSE BUTTON */}
      <TouchableOpacity style={styles.spacing} onPress={navigation.goBack}>
        {CloseButtonMarkup}
      </TouchableOpacity>
    </View>
  );
}
