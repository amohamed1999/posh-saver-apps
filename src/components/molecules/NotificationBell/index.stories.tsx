import type { Meta, StoryObj } from "@storybook/react";
import NotificationBell from ".";

const NotificationBellMeta: Meta<typeof NotificationBell> = {
  title: "Molecules/NotificationBell",
  component: NotificationBell,
};

export default NotificationBellMeta;

export const Default: StoryObj<typeof NotificationBell> = {
  args: {},
};
