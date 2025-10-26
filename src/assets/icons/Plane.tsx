import { IconProps } from "@/components/atoms/Icon/types";
import * as React from "react";
import Svg, { Path } from "react-native-svg";

const Plane = ({ size = 24, color = "#000000", ...props }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" color={color} {...props}>
    <Path
      d="M21 15.75V13.875L13.5 9V3.7125C13.5 2.88361 12.8053 2.25 12 2.25C11.1947 2.25 10.5 2.88366 10.5 3.7125V9L3 13.875V15.75L10.5 13.5V18.8251L8.25 20.2875V21.75L12 21L15.75 21.75V20.2875L13.5 18.8251V13.5L21 15.75Z"
      fill="#0A0C0E"
    />
  </Svg>
);

export default Plane;
