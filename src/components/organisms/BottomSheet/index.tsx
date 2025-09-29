import { TouchableOpacity, View } from "react-native";
import { useEffect, useRef } from "react";
import { AntDesign } from "@expo/vector-icons";
import ActionSheet, { ActionSheetRef } from "react-native-actions-sheet";
import GlobalStyles from "@/constants/GlobalStyles";
import { moderateScale } from "@/constants/Metrics";
import { BottomSheetProps } from "./types";
import styles from "./styles";

export default function BottomSheet({
  isVisible,
  setVisible,
  children,
  draggable = false,
  isCloseButtonHidden = false,
  customSheetContentStyle,
}: BottomSheetProps) {
  const bottomSheetRef = useRef<ActionSheetRef>(null);

  const show = () => {
    if (!bottomSheetRef?.current) return;
    bottomSheetRef?.current?.show();
  };

  const close = () => {
    if (!bottomSheetRef?.current) return;
    bottomSheetRef?.current?.hide();
    setVisible(false);
  };

  useEffect(() => {
    if (isVisible) show();
    else close();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible]);

  return (
    <ActionSheet
      ref={bottomSheetRef}
      gestureEnabled={draggable}
      indicatorStyle={styles.indicator}
      statusBarTranslucent
      onClose={close}
      defaultOverlayOpacity={0.5}
      overlayColor="silver"
    >
      <View style={[styles.sheetContent, customSheetContentStyle]}>
        {!isCloseButtonHidden && (
          <View style={[GlobalStyles.row, styles.sheetContainer]}>
            <TouchableOpacity style={styles.spacing} onPress={close}>
              <AntDesign name="close" size={moderateScale(18)} color="white" />
            </TouchableOpacity>
          </View>
        )}

        <View style={GlobalStyles.mainContainer}>{children}</View>
      </View>
    </ActionSheet>
  );
}
