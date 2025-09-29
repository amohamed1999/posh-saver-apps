import type { Meta, StoryObj } from "@storybook/react";
import Text from "@/components/atoms/Text";
import { View } from "react-native";
import Metrics from "@/constants/Metrics";
import List from ".";

const ListMeta: Meta<typeof List> = {
  title: "Molecules/List",
  component: List,
};

export default ListMeta;

export const Default: StoryObj<typeof List> = {
  args: {},
  render: (props) => (
    <View style={{ width: Metrics.screenWidth }}>
      <List
        {...props}
        data={[
          { id: "1", name: "test" },
          { id: "2", name: "test2" },
        ]}
        renderItem={({ item }) => <Text>{item.name}</Text>}
      />
    </View>
  ),
};
