import type { Meta, StoryObj } from "@storybook/react";
import { horizontalScale, verticalScale } from "@/constants/Metrics";
import Img from ".";

const ImgMeta: Meta<typeof Img> = {
  title: "Atoms/Img",
  component: Img,
};

export default ImgMeta;

export const Default: StoryObj<typeof Img> = {
  args: {
    source: { uri: "https://picsum.photos/200" },
    style: { width: horizontalScale(200), height: verticalScale(200) },
  },
};
