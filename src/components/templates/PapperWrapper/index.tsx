import React from "react";
import { ViewStyle } from "react-native";
import { PapperWrapperProps } from "./types";
import styles from "./styles";
import Spacing from "@/constants/Spacing";
import Colors from "@/constants/Colors";
import getShadowStyle from "@/utils/getShadowStyle";
import { LinearGradient } from "expo-linear-gradient";

const PapperWrapper: React.FC<PapperWrapperProps> = ({
  children,
  style,
  borderRadius = Spacing.x3,
  borderColor = Colors.Gold,
  backgroundColor = Colors.White,
  HSpacing = Spacing.x5,
  VSpacing = Spacing.x3,
  hasShadow = false,
  gridColors,
}) => {
  const customStyle: ViewStyle = {
    backgroundColor: backgroundColor,
    borderColor,
    borderRadius: borderRadius,
    paddingHorizontal: HSpacing,
    paddingVertical: VSpacing,
    borderWidth: borderColor ? 1 : 0,
    ...style,
  };

  return (
    <LinearGradient
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      colors={gridColors || [backgroundColor, backgroundColor]}
      style={[styles.container, !!hasShadow && getShadowStyle(), customStyle]}
    >
      {children}
    </LinearGradient>
  );
};

export default PapperWrapper;
