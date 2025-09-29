import type { Meta, StoryObj } from "@storybook/react";
import Metrics from "@/constants/Metrics";
import { View } from "react-native";
import Colors from "@/constants/Colors";
import InfoRow from ".";

const InfoRowMeta: Meta<typeof InfoRow> = {
  title: "Molecules/InfoRow",
  component: InfoRow,
  decorators: [
    (Story) => (
      <View style={{ width: Metrics.screenWidth }}>
        <Story />
      </View>
    ),
  ],
};

export default InfoRowMeta;

export const Default: StoryObj<typeof InfoRow> = {
  args: {
    containerStyle: { backgroundColor: Colors.White },
    label: "EVENTS",
    value: "EVENTS",
  },
};
