import type { Meta, StoryObj } from "@storybook/react";
import { AntDesign } from "@expo/vector-icons";
import Metrics, { moderateScale } from "@/constants/Metrics";
import Colors from "@/constants/Colors";
import Tab from ".";

const TabMeta: Meta<typeof Tab> = {
  title: "Molecules/Tab",
  component: Tab,
  args: {
    title: "Test",
    tabWidth: Metrics.tabWidth,
  },
  render: (args) => (
    <Tab
      {...args}
      iconComponent={
        <AntDesign
          name="user"
          size={moderateScale(18)}
          color={Colors.primary}
        />
      }
    />
  ),
};

export default TabMeta;

export const Default: StoryObj<typeof Tab> = {
  args: {
    focused: false,
  },
};

export const Focused: StoryObj<typeof Tab> = {
  args: {
    focused: true,
  },
};
