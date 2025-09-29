import type { Meta, StoryObj } from "@storybook/react";
import { action } from "@storybook/addon-actions";
import Text from "@/components/atoms/Text";
import { View } from "react-native";
import BottomSheet from ".";

function TestContentComponent() {
  return (
    <View>
      <Text>test</Text>
    </View>
  );
}

const BottomSheetMeta: Meta<typeof BottomSheet> = {
  title: "Organisms/BottomSheet",
  component: BottomSheet,
};

export default BottomSheetMeta;

export const Default: StoryObj<typeof BottomSheet> = {
  decorators: [
    (Story) => (
      <Story
        args={{
          isVisible: true,
          setVisible: action("set visible"),
          children: <TestContentComponent />,
        }}
      />
    ),
  ],
};
