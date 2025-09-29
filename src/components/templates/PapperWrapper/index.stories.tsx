import type { Meta, StoryObj } from "@storybook/react";
import PapperWrapper from ".";
import Text from "@/components/atoms/Text";

const PapperWrapperMeta: Meta<typeof PapperWrapper> = {
  title: "Templates/PapperWrapper",
  component: PapperWrapper,
};

export default PapperWrapperMeta;

export const Default: StoryObj<typeof PapperWrapper> = {
  args: {},
  render: () => (
    <PapperWrapper>
      <Text>Papper Wrapper</Text>
    </PapperWrapper>
  ),
};
