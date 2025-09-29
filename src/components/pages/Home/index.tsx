import ScreenWrapper from "@/components/templates/ScreenWrapper";
import HomeSectionSlider from "@/components/molecules/HomeSectionSlider";
import { useGetMembershipTypesQuery } from "@/apis/services/memberships";
import DiscountedProducts from "@/data/DiscountedProducts";
import LuxuryProductsData from "@/data/LuxuryProductsData";
import ScrollViewWithoutBar from "@/components/templates/ScrollViewWithoutBar";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import styles from "./styles";

export default function HomePage() {
  const { data: membershipTypesData } = useGetMembershipTypesQuery({
    page_size: 10,
  });

  const membershipsTypes = membershipTypesData?.results.map(
    (membershipType) => {
      return {
        src: membershipType.template_image,
        name: membershipType.name,
        currency: membershipType.currency,
        price: membershipType.price,
      };
    }
  );

  return (
    <ScreenWrapper pageTitle="Home" customStyle={styles.container}>
      <PageTitleHeader />
      <ScrollViewWithoutBar>
        <HomeSectionSlider
          linkTitle="Explore Memberships"
          linkHref="membership-types"
          data={membershipsTypes}
          from="membershipTypes"
        />
        <HomeSectionSlider
          linkTitle="Products"
          linkHref="discounted-products"
          data={DiscountedProducts}
        />
        <HomeSectionSlider
          linkTitle="Luxury Products"
          linkHref="luxury-products"
          data={LuxuryProductsData}
        />
      </ScrollViewWithoutBar>
    </ScreenWrapper>
  );
}
