import React, { useState } from "react";
import { View, TouchableOpacity, Animated } from "react-native";
import Arrow from "@/assets/images/arrow-down.png";
import Img from "@/components/atoms/Image";
import Text from "@/components/atoms/Text";
import Colors from "@/constants/Colors";
import styles from "./styles";

export default function CollapsibleView({
  title,
  children,
  index,
  titleColor,
}: {
  title?: string;
  children: React.ReactNode;
  index?: number;
  titleColor?: keyof typeof Colors;
}) {
  const [expanded, setExpanded] = useState(index === 1);
  const [animation] = useState(new Animated.Value(index === 1 ? 1 : 0));
  const toggleExpand = () => {
    Animated.timing(animation, {
      toValue: expanded ? 0 : 1,
      duration: 500,
      useNativeDriver: false,
    }).start();
    setExpanded(!expanded);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={toggleExpand} style={styles.header}>
        <Text
          style={{
            flex: 1,
          }}
          fontFamily="Poppins600"
          fontSize={16}
          lineHeight={24}
          color={titleColor || "White"}
        >
          {title}
        </Text>
        <Img
          source={Arrow}
          style={expanded ? styles.Arrow : styles.ArrowRotated}
        />
      </TouchableOpacity>
      <Animated.View
        style={{
          height: "auto",
          display: !expanded ? "none" : "flex",
          overflow: "hidden",
        }}
      >
        <View style={styles.content}>{children}</View>
      </Animated.View>
    </View>
  );
}
