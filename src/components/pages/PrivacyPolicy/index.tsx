import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import { useGetSiteConfigQuery } from "@/apis/services/siteConfig";
import RenderHTML from "react-native-render-html";
import { ScrollView } from "react-native";

export default function PrivacyPolicy() {
  const { data: SiteData } = useGetSiteConfigQuery();
  return (
    <ScreenWrapper>
      <ScrollView>
        <PageTitleHeader showSecondaryHeader />
        <RenderHTML source={{ html: SiteData?.privacy_policy ?? "" }} />
      </ScrollView>
    </ScreenWrapper>
  );
}
