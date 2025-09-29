import type { Meta, StoryObj } from "@storybook/react";
import { AntDesign } from "@expo/vector-icons";
import { moderateScale } from "@/constants/Metrics";
import Colors from "@/constants/Colors";
import Button from ".";

const ButtonMeta: Meta<typeof Button> = {
  title: "Atoms/Button",
  component: Button,
};

export default ButtonMeta;

export const Default: StoryObj<typeof Button> = {
  args: {
    title: "Button",
  },
};

export const DefaultWithPrefix: StoryObj<typeof Button> = {
  args: {
    title: "Button With Prefix",
  },
  render: (args) => (
    <Button
      {...args}
      prefix={
        <AntDesign
          name="adduser"
          size={moderateScale(18)}
          color={Colors.Dark}
        />
      }
    />
  ),
};
