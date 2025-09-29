import { StyleSheet, View } from "react-native";
import { AntDesign } from "@expo/vector-icons";

import Colors from "@/constants/Colors";
import GlobalStyles from "@/constants/GlobalStyles";
import { TranslationKeyEnum } from "@/types/TranslationKeyEnum";
import { moderateScale } from "@/constants/Metrics";
import Spacing from "@/constants/Spacing";
import Text from "@/components/atoms/Text";

const styles = StyleSheet.create({
  centering: {
    justifyContent: "center",
  },
  textStyle: {
    color: Colors.White,
    marginStart: Spacing.x1,
  },
});

export default function EmptyComponent({
  i18nKey = "EMPTY",
}: {
  i18nKey: TranslationKeyEnum;
}) {
  return (
    <View style={[GlobalStyles.row, styles.centering]}>
      <AntDesign name="inbox" size={moderateScale(18)} color={Colors.Brown} />
      <Text i18nKey={i18nKey} style={styles.textStyle} fontSize={14} />
    </View>
  );
}
