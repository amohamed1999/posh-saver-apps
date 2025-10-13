import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import { PRIVACY_POLICY_Data } from "@/constants/PoliciesAndFAQs";
import { View , FlatList} from "react-native";
import Text from "@/components/atoms/Text";
import styles from "./styles"

export default function PrivacyPolicy() {
  return (
    <ScreenWrapper>
        <PageTitleHeader showSecondaryHeader />
        <FlatList
        showsVerticalScrollIndicator={false}
        data={PRIVACY_POLICY_Data.description}
        keyExtractor={(el , idx)=>idx.toString()}
        renderItem={({item})=>{
          return(
            <View style={styles.container}>
                <Text style={styles.space} fontFamily="Poppins600" fontSize={16} lineHeight={24} color="Dark100">{item.mainTitle}</Text>
                <Text fontFamily="Poppins400" fontSize={14} lineHeight={21} color="Dark200">{item.title}</Text>
            </View>
          )
        }}
        />
    </ScreenWrapper>
  );
}

