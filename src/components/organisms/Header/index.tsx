import { SimpleLineIcons } from "@expo/vector-icons";
import { I18nManager, StyleSheet, TouchableOpacity, View } from "react-native";
import { getStatusBarHeight } from "react-native-status-bar-height";
import { useNavigation } from "@react-navigation/native";
import GlobalStyles from "@/constants/GlobalStyles";
import Colors from "@/constants/Colors";
import Text from "@/components/atoms/Text";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";

const styles = StyleSheet.create({
  headerStyle: {
    backgroundColor: Colors.Dark,
    paddingHorizontal: Spacing.x4,
    paddingTop: getStatusBarHeight(),
    ...GlobalStyles.rowJustifyBetween,
  },
  hiddenStyle: { opacity: 0 },
  spacing: {
    marginStart: -Spacing.x4,
    padding: Spacing.x4,
  },
});

export default function NavigationHeader({
  title = "",
  hasBackArrow = true,
  hasLogo = false,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isRightComponentHidden = true, // temp
}) {
  const navigation = useNavigation();

  const BackButtonMarkup = (
    <SimpleLineIcons
      name={I18nManager.isRTL ? "arrow-right" : "arrow-left"}
      size={moderateScale(18)}
      color={Colors.White}
    />
  );

  const isBackButtonVisible = hasBackArrow && navigation.canGoBack();

  const onGoToSearch = () => {
    // navigation.navigate("/search");
  };

  return (
    <View style={styles.headerStyle}>
      {/* BACK BUTTON */}
      {!hasLogo && (
        <TouchableOpacity
          disabled={!isBackButtonVisible}
          style={[styles.spacing, !isBackButtonVisible && styles.hiddenStyle]}
          onPress={navigation.goBack}
        >
          {BackButtonMarkup}
        </TouchableOpacity>
      )}

      {/* CENTER COMPONENT */}
      {!!title && !hasLogo && (
        <View>
          <Text fontSize={18} color="White" fontFamily="font500">
            {title}
          </Text>
        </View>
      )}
      {!!hasLogo && (
        <TouchableOpacity style={GlobalStyles.fullSize} onPress={onGoToSearch}>
          <View pointerEvents="none" />
        </TouchableOpacity>
      )}
    </View>
  );
}
