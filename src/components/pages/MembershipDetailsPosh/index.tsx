import ScreenWrapper from "@/components/templates/ScreenWrapper";
import MembershipSelectListTable from "@/components/molecules/MembershipSelectListTablePosh";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import { useLocalSearchParams } from "expo-router";
import styles from "./styles";

export default function MembershipTypesPage() {
  const { membershipId, indx } = useLocalSearchParams();
  const parsedMembershipId = Array.isArray(membershipId)
    ? membershipId[0]
    : membershipId;

  console.log("membershipdata", parsedMembershipId, indx);
  return (
    <ScreenWrapper customStyle={styles.container}>
      <PageTitleHeader showSecondaryHeader/>
      <MembershipSelectListTable
        // id={JSON.parse(parsedMembershipId)}
        // idx={indx}
      />
    </ScreenWrapper>
  );
}
