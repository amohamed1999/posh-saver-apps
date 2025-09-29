import Text from "@/components/atoms/Text";
import { Href, Link } from "expo-router";
import Colors from "@/constants/Colors";
import { DimensionValue, TextStyle } from "react-native";

function TextLink({
  color,
  text,
  spaceTop,
  href,
  customStyle,
}: {
  color: keyof typeof Colors;
  text: string;
  spaceTop?: DimensionValue;
  href: Href<string>;
  customStyle?: TextStyle;
}) {
  const linkStyle: TextStyle = {
    textDecorationLine: "underline",
    marginTop: spaceTop ?? 0,
  };
  return (
    <Link href={href} style={[linkStyle, customStyle]}>
      <Text color={color}>{text}</Text>
    </Link>
  );
}

export default TextLink;
