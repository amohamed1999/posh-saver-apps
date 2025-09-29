import ScreenWrapper from "@/components/templates/ScreenWrapper";
import DiscountedProducts from "@/data/DiscountedProducts";
import PageCardsList from "@/components/molecules/PageCardsList";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";

export default function Products() {
  return (
    <ScreenWrapper>
      <PageTitleHeader showSecondaryHeader />
      <PageCardsList data={DiscountedProducts} />
    </ScreenWrapper>
  );
}
