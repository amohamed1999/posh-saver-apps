import type { Meta, StoryObj } from "@storybook/react";
import LangaugeSection from ".";

const LangaugeSectionMeta: Meta<typeof LangaugeSection> = {
  title: "Molecules/LangaugeSection",
  component: LangaugeSection,
};

export default LangaugeSectionMeta;

export const Default: StoryObj<typeof LangaugeSection> = {
  args: {},
};
