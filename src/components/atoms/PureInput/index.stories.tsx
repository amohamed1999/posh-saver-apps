import type { Meta, StoryObj } from "@storybook/react";
import Colors from "@/constants/Colors";
import PureInput from ".";

const PureInputMeta: Meta<typeof PureInput> = {
  title: "Atoms/PureInput",
  component: PureInput,
};

export default PureInputMeta;

export const Default: StoryObj<typeof PureInput> = {
  args: {
    placeholder: "Search by horse, rider, etc.",
    isPlaceholderDotsHidden: true,
    placeholderTextColor: Colors.White,
    customContainerStyle: {
      width: "100%",
      backgroundColor: Colors.darkPrimary,
    },
  },
};
