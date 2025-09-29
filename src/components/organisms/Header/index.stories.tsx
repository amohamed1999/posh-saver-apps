import type { Meta, StoryObj } from "@storybook/react";
import Metrics from "@/constants/Metrics";
import { View } from "react-native";
import Header from ".";

const HeaderMeta: Meta<typeof Header> = {
  title: "Organisms/Header",
  component: Header,
  decorators: [
    (Story) => (
      <View style={{ width: Metrics.screenWidth }}>
        <Story />
      </View>
    ),
  ],
};

export default HeaderMeta;

export const Default: StoryObj<typeof Header> = {
  args: {
    hasLogo: true,
  },
};

export const WithBackButton: StoryObj<typeof Header> = {
  args: {
    hasLogo: false,
    hasBackArrow: true,
    title: "Test Page",
  },
};
