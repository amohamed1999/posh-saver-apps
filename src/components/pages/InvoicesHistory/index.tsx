import { View} from "react-native"
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import HomePageTransaction from "@/components/molecules/HomePageTransaction";
import styles from "./styles";
export default function InvoicesHistory() {
  return (
    <ScreenWrapper>
            <PageTitleHeader showSecondaryHeader />
            <View style={styles.container}>
            <HomePageTransaction/>
            </View>
        </ScreenWrapper>
  )
}
