import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import { ScrollView , FlatList , View} from "react-native";
import { TERMS_AND_CONDITIONS_Data } from "@/constants/PoliciesAndFAQs";
import Text from "@/components/atoms/Text";

export default function TermsAndConditions() {
  return (
    <ScreenWrapper>
        <PageTitleHeader showSecondaryHeader />
        <FlatList
        showsVerticalScrollIndicator={false}
        data={TERMS_AND_CONDITIONS_Data.description}
        keyExtractor={(_, idx) => idx.toString()}
        renderItem={({ item }) => {
          return (
            <View style={{marginBottom:8}}>
              <Text fontFamily="Poppins400" color="Dark100" fontSize={14} lineHeight={21}>{item?.title}</Text>
            </View>
          );
        }}
       
        />
    </ScreenWrapper>
  );
}
