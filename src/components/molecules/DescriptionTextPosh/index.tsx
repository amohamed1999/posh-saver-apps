import Text from "@/components/atoms/Text";
import ScrollViewWithoutBar from "@/components/templates/ScrollViewWithoutBar";
import { View } from "react-native";
import CollapsibleView from "@/components/molecules/CollapseMoleculePosh";
import DescriptionData from "./types";
import styles from "./styles";

function DescriptionText({ data }: { data: DescriptionData }) {
  return (
    <ScrollViewWithoutBar>
      {data.description.map(
        (
          text: {
            mainTitle?: string;
            title: string;
          },
          index: number
        ) => (
          <CollapsibleView
            title={text?.mainTitle}
            index={index + 1}
            titleColor="Dark100"
          >
            <View style={styles.descriptionContainer}>
              <Text
                color="Dark300"
                fontFamily="Poppins400"
                fontSize={14}
                lineHeight={21}
              >
                {text?.title}
              </Text>
            </View>
          </CollapsibleView>
        )
      )}
    </ScrollViewWithoutBar>
  );
}

export default DescriptionText;
