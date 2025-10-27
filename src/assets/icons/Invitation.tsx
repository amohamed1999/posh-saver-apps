import { IconProps } from "@/components/atoms/Icon/types";
import * as React from "react";
import Svg, { Path } from "react-native-svg";

const Invitation = ({ size = 24, color = "#000000", ...props }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" color={color} {...props}>
    <Path
        d="M10.3496 1.3875L10.9121 0.825C11.5121 0.225 12.4871 0.225 13.0871 0.825"
        stroke={color}
        strokeOpacity={0.65}
        strokeWidth={0.75}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    <Path
        d="M22.7246 10.4609L20.0996 7.83594"
        stroke={color}
        strokeOpacity={0.65}
        strokeWidth={0.75}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    <Path
        d="M2.70039 9L1.27539 10.4625"
        stroke={color}
        strokeOpacity={0.65}
        strokeWidth={0.75}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    <Path
        d="M4.76278 11.3259L3.60028 5.62586C3.45028 4.95086 3.90028 4.31336 4.53778 4.16336L16.0128 1.76336C16.6878 1.61336 17.3253 2.06336 17.4753 2.70086L19.2753 11.2884"
        stroke={color}
        strokeOpacity={0.65}
        strokeWidth={0.75}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    <Path
        d="M6.78711 12.9758L5.28711 5.70078L15.9371 3.48828L17.8121 12.4883"
        stroke={color}
        strokeOpacity={0.65}
        strokeWidth={0.75}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    <Path
        d="M7.875 7.5375L14.325 6.1875"
        stroke={color}
        strokeOpacity={0.65}
        strokeWidth={0.75}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    <Path
        d="M8.3252 9.71328L14.7752 8.36328"
        stroke={color}
        strokeOpacity={0.65}
        strokeWidth={0.75}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    <Path
        d="M8.77539 11.8891L15.2254 10.5391"
        stroke={color}
        strokeOpacity={0.65}
        strokeWidth={0.75}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    <Path
        d="M15.6746 12.7109L14.2871 13.0109"
        stroke={color}
        strokeOpacity={0.65}
        strokeWidth={0.75}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    <Path
        d="M15.5254 16.3484L22.7254 10.4609V22.0859C22.7254 22.4984 22.5379 22.9109 22.2754 23.1734C22.0129 23.4359 21.6004 23.6234 21.1879 23.6234H2.81289C2.40039 23.6234 1.98789 23.4359 1.72539 23.1734C1.42539 22.8734 1.27539 22.4984 1.27539 22.0859V10.4609L8.43789 16.3109"
        stroke={color}
        strokeOpacity={0.65}
        strokeWidth={0.75}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    <Path
        d="M22.2746 23.1766C22.0121 23.4391 21.5996 23.6266 21.1871 23.6266H2.81211C2.39961 23.6266 1.98711 23.4391 1.72461 23.1766L10.9121 13.9891C11.5121 13.3891 12.4871 13.3891 13.0871 13.9891L22.2746 23.1766Z"
        stroke={color}
        strokeOpacity={0.65}
        strokeWidth={0.75}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
  </Svg>
);

export default Invitation;
