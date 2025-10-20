import { ScrollView, View } from "react-native";
import React, { useEffect } from "react";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import styles from "./styles";
import ControllableInput from "@/components/molecules/ControllableInput";
import Colors from "@/constants/Colors";
import { Controller, useForm, useWatch } from "react-hook-form";
import {
  useGetCustomersQuery,
  useUpdateCustomerMutation,
} from "@/apis/services/customers";
import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";
import Toast from "react-native-toast-message";
import HandleErrors from "@/utils/handleErrors";
import { router } from "expo-router";
import { Dropdown } from "react-native-element-dropdown";
import {
  getCountries,
  getCountryCallingCode,
  isValidPhoneNumber,
  parsePhoneNumber,
} from "react-phone-number-input";

const UpdateName = () => {
  const { data: userData, isLoading: isUpdateCustomerLoading } =
    useGetCustomersQuery({ page_size: 1 });
  const [updateCustomer] = useUpdateCustomerMutation();
  const { control, setValue, handleSubmit } = useForm();
  const countriesNamesShort = getCountries();
  const countryShortNameWatcher = useWatch({
    control,
    name: "mobile_code",
  });

  useEffect(() => {
    setValue("mobile", userData?.results?.[0]?.mobile);
    setValue("mobile_code_char", userData?.results?.[0]?.mobile_code);
  }, []);
  const onSubmit = (data: any) => {
    const customerData = {
      mobile_code_char: parsePhoneNumber(data.NewPhoneNumber)?.country,
      mobile: parsePhoneNumber(data.new_mobile_code_char)
        ?.formatInternational()
        .split(" ")
        .slice(1)
        .join(""),
    };
    updateCustomer([String(userData?.results[0].id), customerData])
      .unwrap()
      .then(() => {
        Toast.show({
          type: "success",
          text1: `Your data has been updated successfully!`,
        });
        router.replace("/profile/profile-details");
      })
      .catch(HandleErrors);
  };

  return (
    <ScreenWrapper>
      <PageTitleHeader showSecondaryHeader />
      <ScrollView>
        <View style={styles.formContainer}>
          <View style={{ display: "flex", flexDirection: "row", gap: 16 }}>
            <View style={{ width: "20%" }}>
              <ControllableInput
                prefix={null}
                control={control}
                name="mobile_code_char"
                editable={false}
                customContainerStyle={styles.inputContainer}
                placeholderTextColor={Colors.Dark300}
                suffix={null}
                isPlaceholderDotsHidden
                style={styles.placeholderStyle}
              />
            </View>
            <View style={styles.inputWrapper}>
              <ControllableInput
                prefix={null}
                control={control}
                name="mobile"
                editable={false}
                customContainerStyle={styles.inputContainer}
                style={styles.placeholderStyle}
                placeholder="Phone Number"
                placeholderTextColor={Colors.Dark300}
                suffix={null}
                isPlaceholderDotsHidden
              />
            </View>
          </View>

          <View style={{ display: "flex", flexDirection: "row", gap: 16 }}>
            <View style={{ width: "30%" }}>
              <Controller
                control={control}
                name="new_mobile_code_char"
                render={({ field: countryShortName }) => (
                  <Dropdown
                    mode="modal"
                    style={[
                      styles.inputContainer,
                      styles.selectInputHeight,
                      styles.mobileCodeWidth,
                    ]}
                    placeholderStyle={[
                      styles.placeholderStyle,
                      styles.placeHolderFontSize,
                    ]}
                    containerStyle={styles.inputSearchContainerStyle}
                    selectedTextStyle={[
                      styles.placeholderStyle,
                      { fontSize: 12 },
                    ]}
                    inputSearchStyle={styles.inputSearchStyle}
                    data={countriesNamesShort.map((item) => ({
                      value: item,
                      label: `${item} +${getCountryCallingCode(item)}`,
                    }))}
                    searchPlaceholder="Search Mobile Code"
                    labelField="label"
                    valueField="value"
                    placeholder="Code"
                    value={countryShortName.value}
                    onChange={(e) => {
                      countryShortName.onChange(e.value);
                      setValue(
                        "mobile_code",
                        // @ts-ignore
                        `+${getCountryCallingCode(e.value)}`
                      );
                    }}
                    backgroundColor="transparent"
                    activeColor={Colors.Gold}
                    search
                  />
                )}
              />
            </View>
            <View style={styles.inputWrapper}>
              <ControllableInput
                prefix={null}
                control={control}
                name="NewPhoneNumber"
                rules={{
                  validate: (value) => {
                    return !isValidPhoneNumber(
                      countryShortNameWatcher + String(value)
                    )
                      ? "Invalid phone number"
                      : true;
                  },
                  required: "Phone Number is required",
                }}
                customContainerStyle={styles.inputContainer}
                style={styles.placeholderStyle}
                placeholder="Phone Number"
                placeholderTextColor={Colors.Dark300}
                suffix={null}
                isPlaceholderDotsHidden
              />
            </View>
          </View>

          <Button
            title="Send verification code"
            onPress={handleSubmit(onSubmit)}
            lineHeight={19}
            color="White"
          />
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

export default UpdateName;
