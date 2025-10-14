import ScreenWrapper from "@/components/templates/ScreenWrapper";
import MembershipsList from "@/components/molecules/MembershipsListPosh";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import styles from "./styles";

export default function MembershipTypesPage() {
  return (
    <ScreenWrapper customStyle={styles.container}>
      <PageTitleHeader showSecondaryHeader />
      <MembershipsList />
    </ScreenWrapper>
  );
}
