import type { Meta, StoryObj } from "@storybook/react";
import EmptyComponent from ".";

const EmptyComponentMeta: Meta<typeof EmptyComponent> = {
  title: "Atoms/EmptyComponent",
  component: EmptyComponent,
};

export default EmptyComponentMeta;

export const Default: StoryObj<typeof EmptyComponent> = {
  args: {},
};
