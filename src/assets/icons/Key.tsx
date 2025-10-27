import { IconProps } from "@/components/atoms/Icon/types";
import * as React from "react";
import Svg, { Path } from "react-native-svg";

const Key = ({ size = 24, color = "#000000", ...props }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" color={color} {...props}>
    <Path
      d="M19.7897 14.9303C17.7297 16.9803 14.7797 17.6103 12.1897 16.8003L7.47966 21.5003C7.13966 21.8503 6.46966 22.0603 5.98966 21.9903L3.80966 21.6903C3.08966 21.5903 2.41966 20.9103 2.30966 20.1903L2.00966 18.0103C1.93966 17.5303 2.16966 16.8603 2.49966 16.5203L7.19966 11.8203C6.39966 9.22031 7.01966 6.27031 9.07966 4.22031C12.0297 1.27031 16.8197 1.27031 19.7797 4.22031C22.7397 7.17031 22.7397 11.9803 19.7897 14.9303Z"
      stroke={color}
      strokeOpacity={0.65}
      strokeWidth={1.5}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M6.88965 17.4883L9.18965 19.7883"
      stroke={color}
      strokeOpacity={0.65}
      strokeWidth={1.5}
      strokeMiterlimit={10}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M14.5 11C15.3284 11 16 10.3284 16 9.5C16 8.67157 15.3284 8 14.5 8C13.6716 8 13 8.67157 13 9.5C13 10.3284 13.6716 11 14.5 11Z"
      stroke={color}
      strokeOpacity={0.65}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export default Key;
