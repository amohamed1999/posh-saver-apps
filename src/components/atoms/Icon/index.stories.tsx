import type { Meta, StoryObj } from "@storybook/react";
import Colors from "@/constants/Colors";
import { moderateScale } from "@/constants/Metrics";
import Icon from ".";

const IconMeta: Meta<typeof Icon> = {
  title: "Atoms/Icon",
  component: Icon,
};

export default IconMeta;

export const Default: StoryObj<typeof Icon> = {
  args: {
    name: "edit",
    color: Colors.primary,
    size: moderateScale(18),
  },
};
