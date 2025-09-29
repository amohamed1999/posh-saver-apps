import PageCardsList from "@/components/molecules/PageCardsList";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import LuxuryProductsData from "@/data/LuxuryProductsData";

export default function LuxuryProducts() {
  return (
    <ScreenWrapper>
      <PageTitleHeader showSecondaryHeader />
      <PageCardsList data={LuxuryProductsData} />
    </ScreenWrapper>
  );
}
