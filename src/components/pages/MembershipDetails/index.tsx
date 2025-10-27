import ScreenWrapper from "@/components/templates/ScreenWrapper";
import MembershipDetailsMolecule from "@/components/molecules/MembershipDetailsMolecule";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import styles from "./styles";

export default function MembershipTypesPage() {
  return (
    <ScreenWrapper customStyle={styles.container}>
      <PageTitleHeader showSecondaryHeader />
      <MembershipDetailsMolecule />
    </ScreenWrapper>
  );
}
