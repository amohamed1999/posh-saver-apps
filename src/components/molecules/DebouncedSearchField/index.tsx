import { TouchableOpacity } from "react-native";
import { useMemo, useEffect, useState } from "react";
import { AntDesign } from "@expo/vector-icons";
import { debounce } from "lodash-es";
import Colors from "@/constants/Colors";
import PureInput from "@/components/atoms/PureInput";
import { moderateScale } from "@/constants/Metrics";
import Icon from "@/components/atoms/IconOld";

export default function DebouncedSearchField({
  onSearchChange = (_e: string | undefined) => {},
  withCloseButton = false,
  onSubmit = () => {},
}) {
  const [searchValue, setSearchValue] = useState<string | undefined>(undefined);

  const debouncedSearchHandler = useMemo(
    () => debounce(onSearchChange, 300),
    []
  );

  useEffect(() => {
    if (searchValue === undefined) return;

    debouncedSearchHandler(searchValue);
  }, [searchValue, debouncedSearchHandler]);

  const onDismiss = () => {
    setSearchValue("");
  };

  return (
    <PureInput
      placeholder="Search by horse, rider, etc."
      isPlaceholderDotsHidden
      onChangeText={setSearchValue}
      onSubmitEditing={onSubmit}
      value={searchValue}
      suffix={
        withCloseButton === false && searchValue ? (
          <TouchableOpacity onPress={onDismiss}>
            <AntDesign
              name="close"
              size={moderateScale(20)}
              color={Colors.White}
            />
          </TouchableOpacity>
        ) : (
          <Icon name="filter" color={Colors.White} size={moderateScale(24)} />
        )
      }
    />
  );
}
