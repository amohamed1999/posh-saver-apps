import { FlatList, TouchableOpacity, View } from "react-native";
import { useState } from "react";
import ReactNativeModal from "react-native-modal";
import { SimpleLineIcons, AntDesign } from "@expo/vector-icons";
import Metrics, { moderateScale } from "@/constants/Metrics";
import Text from "@/components/atoms/Text";
import GlobalStyles from "@/constants/GlobalStyles";
import LoadingComponent from "@/components/atoms/LoadingComponent";
import Colors from "@/constants/Colors";
import i18n from "@/i18n";
import PureInput from "@/components/atoms/PureInput";
import styles from "./styles";
import { NormalSelectionModalProps } from "./types";

export default function NormalSelectionModal({
  data,
  onChange,
  inputValue,
  InputLabel,
  InputPlaceholder = i18n.t("CHOOSE"),
  error,
  containerStyle,
  customInputStyle,
  isLoading,
  prefix,
  emptyPlaceholder,
}: NormalSelectionModalProps) {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const onShowModal = () => {
    setIsModalVisible(true);
  };
  const onDismissModal = () => {
    setIsModalVisible(false);
  };

  const onSelectItem = (selectedItemValue: number | string) => {
    onChange(selectedItemValue);
    onDismissModal();
  };

  const ModalMarkup = (
    <ReactNativeModal
      isVisible={isModalVisible}
      onBackdropPress={onDismissModal}
      useNativeDriver
      hideModalContentWhileAnimating
    >
      <View style={styles.modalContainer}>
        <FlatList
          style={{ height: Metrics.screenHeight / 3 }}
          keyExtractor={(_) => `${_.value}`}
          showsVerticalScrollIndicator={false}
          data={data}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => onSelectItem(item?.value)}
              style={[GlobalStyles.row, styles.pressSpace]}
            >
              <Text fontSize={18} style={styles.text}>
                {item.label}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </ReactNativeModal>
  );

  const InputIcon = data?.length ? (
    <SimpleLineIcons
      name="arrow-down"
      size={moderateScale(16)}
      color={Colors.DarkGray}
    />
  ) : (
    <AntDesign name="inbox" size={moderateScale(16)} color={Colors.DarkGray} />
  );

  const selectedItem = data?.find((item) => item.value === inputValue);

  return (
    <View>
      <TouchableOpacity
        disabled={isLoading || !data?.length}
        onPress={onShowModal}
      >
        <PureInput
          editable={false}
          labelText={InputLabel}
          placeholder={emptyPlaceholder || InputPlaceholder}
          isPlaceholderDotsHidden
          placeholderTextColor={Colors.DarkGray}
          value={selectedItem?.label}
          customInputColorWhenDisabled={Colors.Dark}
          customContainerStyle={containerStyle}
          customInputStyle={customInputStyle}
          error={error}
          prefix={prefix}
          suffix={!isLoading ? InputIcon : <LoadingComponent />}
        />
      </TouchableOpacity>

      {ModalMarkup}
    </View>
  );
}
