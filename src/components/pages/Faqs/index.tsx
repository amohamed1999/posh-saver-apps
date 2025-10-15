import DescriptionText from "@/components/molecules/DescriptionText";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import { FAQS } from "@/constants/PoliciesAndFAQs";

export default function Faqs() {
  return (
    <ScreenWrapper>
      <PageTitleHeader showSecondaryHeader />
      <DescriptionText data={FAQS} />
    </ScreenWrapper>
  );
}
