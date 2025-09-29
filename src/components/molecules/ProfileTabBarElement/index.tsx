import Colors from "@/constants/Colors";
import Metrics, { moderateScale } from "@/constants/Metrics";
import { AntDesign } from "@expo/vector-icons";
import { NavigationTabProps } from "../Tab/types";
import NavigationTab from "../Tab";

export default function ProfileTabBarElement({
  focused,
}: Partial<NavigationTabProps>) {
  return (
    <NavigationTab
      title="PROFILE"
      iconComponent={
        <AntDesign
          name="user"
          size={moderateScale(24)}
          color={Colors.primary}
        />
      }
      focused={Boolean(focused)}
      tabWidth={Metrics.tabWidth}
    />
  );
}
