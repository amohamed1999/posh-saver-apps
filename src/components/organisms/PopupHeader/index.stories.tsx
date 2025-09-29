import type { Meta, StoryObj } from "@storybook/react";
import Metrics from "@/constants/Metrics";
import { View } from "react-native";
import PopupHeader from ".";

const PopupHeaderMeta: Meta<typeof PopupHeader> = {
  title: "Organisms/PopupHeader",
  component: PopupHeader,
  decorators: [
    (Story) => (
      <View style={{ width: Metrics.screenWidth }}>
        <Story />
      </View>
    ),
  ],
};

export default PopupHeaderMeta;

export const Default: StoryObj<typeof PopupHeader> = {
  args: {
    title: "Text Modal",
  },
};
