import type { Meta, StoryObj } from "@storybook/react";
import SectionTitle from ".";

const SectionTitleMeta: Meta<typeof SectionTitle> = {
  title: "Molecules/SectionTitle ",
  component: SectionTitle,
};

export default SectionTitleMeta;

export const Default: StoryObj<typeof SectionTitle> = {
  args: {
    customContainerStyle: { width: "100%" },
    i18nKey: "EVENTS",
  },
};
