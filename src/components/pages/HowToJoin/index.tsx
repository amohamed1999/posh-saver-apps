import PageInfoSlider from "@/components/molecules/PageInfoSlider";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import HowToJoinData from "@/data/HowToJoinData";
import { router } from "expo-router";

export default function HowToJoin() {
  return (
    <ScreenWrapper>
      <PageTitleHeader showSecondaryHeader />
      <PageInfoSlider
        data={HowToJoinData}
        lastStepFn={() => router.push("/(drawer)")}
      />
    </ScreenWrapper>
  );
}
