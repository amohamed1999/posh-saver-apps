import React from "react";
import { IconComponentProps } from "./types";
import { iconsList } from "./list";
import { View } from "react-native";
import Colors from "@/constants/Colors";

const Icon = ({
  name,
  size,
  color = "Dark",
  direction,
  rotate,
  style,
  onPress,
}: IconComponentProps) => {
  const IconComponent = iconsList[name];
  return (
    <View
      style={{
        backgroundColor: "red",
        alignItems: "center",
        justifyContent: "center",
        direction: direction || "inherit",
        transform: [{ rotate: `${rotate ? rotate : 0}deg` }],
        ...style,
      }}
    >
      {IconComponent && (
        <IconComponent
          onPress={onPress}
          size={size || 24}
          color={Colors[color] as keyof typeof Colors}
        />
      )}
    </View>
  );
};

export default Icon;
