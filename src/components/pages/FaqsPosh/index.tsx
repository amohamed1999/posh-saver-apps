import DescriptionText from "@/components/molecules/DescriptionTextPosh";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import { FAQSData } from "@/constants/PoliciesAndFAQs";

export default function Faqs() {
  return (
    <ScreenWrapper>
      <PageTitleHeader showSecondaryHeader />
      <DescriptionText data={FAQSData} />
    </ScreenWrapper>
  );
}
