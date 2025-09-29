import type { Meta, StoryObj } from "@storybook/react";
import { View } from "react-native";
import Metrics from "@/constants/Metrics";
import { useForm } from "react-hook-form";
import ControllableInput from ".";

const ControllableInputMeta: Meta<typeof ControllableInput> = {
  title: "Molecules/ControllableInput",
  component: ControllableInput,
  decorators: [
    (Story, args) => {
      const { control } = useForm({});

      return (
        <View style={{ width: Metrics.screenWidth }}>
          <Story args={{ ...args, control }} />
        </View>
      );
    },
  ],
};

export default ControllableInputMeta;

export const Default: StoryObj<typeof ControllableInput> = {
  args: {
    name: "test",
  },
};
