import type { Meta, StoryObj } from "@storybook/react";
import Text from ".";

const TextMeta: Meta<typeof Text> = {
  title: "Atoms/Text",
  component: Text,
};

export default TextMeta;

export const Default: StoryObj<typeof Text> = {
  args: {
    children: "Text",
  },
};
