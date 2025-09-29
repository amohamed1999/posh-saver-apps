import type { Meta, StoryObj } from "@storybook/react";
import { action } from "@storybook/addon-actions";
import { View } from "react-native";
import Metrics from "@/constants/Metrics";
import NormalSelectionModal from ".";

const NormalSelectionModalMeta: Meta<typeof NormalSelectionModal> = {
  title: "Molecules/NormalSelectionModal",
  component: NormalSelectionModal,
  decorators: [
    (Story) => (
      <View style={{ width: Metrics.screenWidth }}>
        <Story />
      </View>
    ),
  ],
};

export default NormalSelectionModalMeta;

export const Default: StoryObj<typeof NormalSelectionModal> = {
  args: {
    onChange: action("on change"),
  },
};
