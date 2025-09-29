import { AntDesign } from "@expo/vector-icons";
import Colors from "@/constants/Colors";
import { NavigationTabProps } from "@/components/molecules/Tab/types";
import Metrics, { moderateScale } from "@/constants/Metrics";
import NavigationTab from "../Tab";

export default function HomeTabBarElement({
  focused,
}: Partial<NavigationTabProps>) {
  return (
    <NavigationTab
      title="HOME"
      iconComponent={
        <AntDesign
          name="home"
          size={moderateScale(24)}
          color={Colors.Primary100}
        />
      }
      focused={Boolean(focused)}
      tabWidth={Metrics.tabWidth}
    />
  );
}
