import type { Meta, StoryObj } from "@storybook/react";
import ProfileTabBarElement from ".";

const ProfileTabBarElementMeta: Meta<typeof ProfileTabBarElement> = {
  title: "Molecules/ProfileTabBarElement",
  component: ProfileTabBarElement,
};

export default ProfileTabBarElementMeta;

export const Default: StoryObj<typeof ProfileTabBarElement> = {
  args: {},
};
