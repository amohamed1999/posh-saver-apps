import type { Meta, StoryObj } from "@storybook/react";
import HomeTabBarElement from ".";

const HomeTabBarElementMeta: Meta<typeof HomeTabBarElement> = {
  title: "Molecules/HomeTabBarElement",
  component: HomeTabBarElement,
};

export default HomeTabBarElementMeta;

export const Default: StoryObj<typeof HomeTabBarElement> = {
  args: {},
};
