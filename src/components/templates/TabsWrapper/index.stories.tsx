import type { Meta, StoryObj } from "@storybook/react";
import TabsWrapper from ".";
import { View } from "react-native";
import Metrics from "@/constants/Metrics";
import { TabsWrapperProps } from "./types";
import Colors from "@/constants/Colors";

const TabsWrapperMeta: Meta<typeof TabsWrapper> = {
  title: "Templates/TabsWrapper",
  component: TabsWrapper,
};

export default TabsWrapperMeta;

const FirstRoute = () => (
  <View style={{ flex: 1, backgroundColor: Colors.dark }} />
);

const SecondRoute = () => (
  <View style={{ flex: 1, backgroundColor: Colors.light }} />
);

const tabsMock: TabsWrapperProps["tabs"] = [
  {
    title: "First",
    key: "first",
    Screen: FirstRoute,
  },
  {
    title: "Second",
    key: "second",
    Screen: SecondRoute,
  },
];

export const Default: StoryObj<typeof TabsWrapper> = {
  args: { tabs: tabsMock },
  decorators: [
    (Story) => (
      <View
        style={{
          width: Metrics.screenWidth,
          height: Metrics.screenHeight / 1.1,
        }}
      >
        <Story />
      </View>
    ),
  ],
};
