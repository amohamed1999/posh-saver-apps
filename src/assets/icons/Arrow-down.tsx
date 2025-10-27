import { IconProps } from "@/components/atoms/Icon/types";
import * as React from "react";
import Svg, { Path } from "react-native-svg";

const ArrowDown = ({ size = 24, color = "#000000", ...props }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" color={color} {...props}>
    <Path
      d="M19.92 8.94995L13.4 15.47C12.63 16.24 11.37 16.24 10.6 15.47L4.07996 8.94995"
      stroke={color}
      strokeWidth={1.5}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export default ArrowDown;
