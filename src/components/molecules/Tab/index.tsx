import { View, ViewStyle } from "react-native";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import Text from "@/components/atoms/Text";
import { NavigationTabProps } from "./types";
import styles from "./styles";

const SPACE_BETWEEN = Spacing.x2;

export default function NavigationTab({
  focused,
  title,
  tabWidth,
  iconComponent,
}: NavigationTabProps) {
  const containerStyle: ViewStyle = {
    ...styles.container,
    marginHorizontal: SPACE_BETWEEN,
    width: tabWidth - SPACE_BETWEEN * 2,
  };

  const focusContainer: ViewStyle = {
    backgroundColor: focused ? "#D1D5DB" : "transpparent",
    borderRadius: moderateScale(16),
  };

  return (
    <View style={[containerStyle, focusContainer]}>
      {iconComponent}
      <Text fontSize={10} style={styles.text}>
        {title}
      </Text>
    </View>
  );
}
