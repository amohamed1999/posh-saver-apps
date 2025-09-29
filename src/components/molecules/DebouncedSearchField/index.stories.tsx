import type { Meta, StoryObj } from "@storybook/react";
import { View } from "react-native";
import Metrics from "@/constants/Metrics";
import DebouncedSearchField from ".";

const DebouncedSearchFieldMeta: Meta<typeof DebouncedSearchField> = {
  title: "Molecules/DebouncedSearchField",
  component: DebouncedSearchField,
  decorators: [
    (Story) => (
      <View style={{ width: Metrics.screenWidth }}>
        <Story />
      </View>
    ),
  ],
};

export default DebouncedSearchFieldMeta;

export const Default: StoryObj<typeof DebouncedSearchField> = {
  args: {},
};
