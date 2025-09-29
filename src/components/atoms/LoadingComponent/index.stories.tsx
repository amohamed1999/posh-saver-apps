import type { Meta, StoryObj } from "@storybook/react";
import LoadingComponent from ".";

const LoadingComponentMeta: Meta<typeof LoadingComponent> = {
  title: "Atoms/LoadingComponent",
  component: LoadingComponent,
};

export default LoadingComponentMeta;

export const Default: StoryObj<typeof LoadingComponent> = {
  args: {},
};
