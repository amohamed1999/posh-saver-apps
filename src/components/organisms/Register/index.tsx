import { View } from "react-native";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import Text from "@/components/atoms/Text";
import ControllableInput from "@/components/molecules/ControllableInput";
import { Controller, useForm, useWatch } from "react-hook-form";
import Colors from "@/constants/Colors";
import {
  getCountries,
  getCountryCallingCode,
  isValidPhoneNumber,
} from "react-phone-number-input";
import { Dropdown } from "react-native-element-dropdown";
import { useGetAllCountriesQuery } from "@/apis/services/countries";
import { AllCountriesItem } from "@/apis/types/countries";
import Button from "@/components/atoms/Button";
import HandleErrors from "@/utils/handleErrors";
import { useCustomerRegisterMutation } from "@/apis/services/customers";
import TextLink from "@/components/molecules/TextLink";
import Spacing from "@/constants/Spacing";
import PageLogo from "@/components/molecules/PageLogo";
import Icon from "@/components/atoms/Icon";
import { useSelector } from "react-redux";
import * as Linking from "expo-linking";
import { RootState } from "@/redux";
import styles from "./styles";

function Register() {
  const { control, handleSubmit, setValue } = useForm();
  const membershipid = useSelector(
    (state: RootState) => state?.app?.membershipId
  );
  const membershipCurrency = useSelector(
    (state: RootState) => state?.app?.currency
  );

  const TITLES = [
    { label: "Mr", value: "Mr" },
    { label: "Mrs", value: "Mrs" },
    { label: "Ms", value: "Ms" },
  ];

  const { data: countries } = useGetAllCountriesQuery();
  const [customerRegister] = useCustomerRegisterMutation();
  const countriesNamesShort = getCountries();
  const countryShortNameWatcher = useWatch({
    control,
    name: "mobile_code",
  });
  const onSubmit = (data: any) => {
    const sendingData = {
      first_name: data.firstName,
      title: data.title.value,
      last_name: data.lastName,
      email: data.email,
      mobile: data.mobile_code + data.phoneNumber,
      mobile_code: data.mobile_code,
      mobile_code_char: data.mobile_code_char,
      country: data.country.value,
      residential_country: data.residence.value,
      voucher_code: data.voucher_code || null,
      currency: membershipCurrency,
      membership_id: String(membershipid),
    };
    customerRegister(sendingData)
      .unwrap()
      .then((user) => {
        if (user?.payment_link) Linking.openURL(user?.payment_link);
      })
      .catch(HandleErrors);
  };

  return (
    <ScreenWrapper customStyle={styles.container}>
      <View style={styles.registerContainer}>
        <View style={styles.TextContainer}>
          <Text
            color="Dark"
            fontSize={34}
            lineHeight={51}
            fontFamily="BigShouldersDisplay_600SemiBold"
          >
            Sign up to{" "}
            <Text
              color="Secondary500"
              fontSize={34}
              lineHeight={51}
              fontFamily="BigShouldersDisplay_600SemiBold"
            >
              Posh Saver
            </Text>
          </Text>
          <Text fontSize={14} lineHeight={21} color="Dark200">
            Enter details to create your account
          </Text>
        </View>
        <View style={styles.formContainer}>
          {/* <Controller
            control={control}
            name="title"
            rules={{
              required: "Title is required",
            }}
            render={({ field }) => (
              <Dropdown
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
                selectedTextStyle={[styles.placeholderStyle, { fontSize: 12 }]}
                data={TITLES}
                labelField="label"
                valueField="value"
                placeholder="Title"
                value={field.value}
                onChange={field.onChange}
              />
            )}
          /> */}
          <View style={styles.nameContainer}>
            <View style={styles.inputWrapper}>
              <ControllableInput
                prefix={
                  <Icon name="profile" color={Colors.Dark300} size={24} />
                }
                control={control}
                name="firstName"
                rules={{
                  required: "First Name is required",
                }}
                customContainerStyle={styles.inputContainer}
                placeholder="First Name"
                style={styles.placeholderStyle}
                placeholderTextColor={Colors.Dark300}
                suffix={null}
                isPlaceholderDotsHidden
              />
            </View>
            <View style={styles.inputWrapper}>
              <ControllableInput
                prefix={
                  <Icon name="profile" color={Colors.Dark300} size={24} />
                }
                control={control}
                name="lastName"
                rules={{
                  required: "Last Name is required",
                }}
                customContainerStyle={styles.inputContainer}
                placeholder="Last Name"
                style={styles.placeholderStyle}
                placeholderTextColor={Colors.Dark300}
                suffix={null}
                isPlaceholderDotsHidden
              />
            </View>
          </View>
          <ControllableInput
            prefix={<Icon name="mail" color={Colors.Dark300} size={24} />}
            control={control}
            name="email"
            rules={{
              validate: (value) =>
                // eslint-disable-next-line no-control-regex
                /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/.test(
                  value
                )
                  ? true
                  : "Invalid Email",
              required: "Email is required",
            }}
            customContainerStyle={styles.inputContainer}
            placeholder="Email"
            placeholderTextColor={Colors.Dark300}
            suffix={null}
            isPlaceholderDotsHidden
            style={styles.placeholderStyle}
          />
          <View style={{ display: "flex", flexDirection: "row", gap: 16 }}>
            <View style={{ width: "30%" }}>
              <Controller
                control={control}
                name="mobile_code_char"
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
                prefix={<Icon name="phone" color={Colors.Dark300} size={24} />}
                control={control}
                name="phoneNumber"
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

          <View style={styles.nameContainer}>
            <View style={styles.inputWrapper}>
              <Controller
                control={control}
                name="country"
                rules={{
                  required: "Country is required",
                }}
                render={({ field }) => (
                  <Dropdown
                    mode="modal"
                    style={[styles.inputContainer, styles.selectInputHeight]}
                    placeholderStyle={[
                      styles.placeholderStyle,
                      styles.placeHolderFontSize,
                    ]}
                    containerStyle={styles.inputSearchContainerStyle}
                    selectedTextStyle={styles.placeholderStyle}
                    inputSearchStyle={styles.inputSearchStyle}
                    data={
                      countries?.map((item: AllCountriesItem) => ({
                        value: String(item.id),
                        label: item.name,
                      })) ?? []
                    }
                    searchPlaceholder="Search Countries"
                    labelField="label"
                    valueField="value"
                    placeholder="Country"
                    value={field.value}
                    onChange={field.onChange}
                    backgroundColor="transparent"
                    activeColor={Colors.Gold}
                    search
                  />
                )}
              />
            </View>
            <View style={styles.inputWrapper}>
              <Controller
                control={control}
                name="residence"
                rules={{
                  required: "Residence is required",
                }}
                render={({ field }) => (
                  <Dropdown
                    mode="modal"
                    style={[styles.inputContainer, styles.selectInputHeight]}
                    placeholderStyle={[
                      styles.placeholderStyle,
                      styles.placeHolderFontSize,
                    ]}
                    containerStyle={styles.inputSearchContainerStyle}
                    selectedTextStyle={styles.placeholderStyle}
                    inputSearchStyle={styles.inputSearchStyle}
                    data={
                      countries?.map((item: AllCountriesItem) => ({
                        value: String(item.id),
                        label: item.name,
                      })) ?? []
                    }
                    searchPlaceholder="Search Countries"
                    labelField="label"
                    valueField="value"
                    placeholder="Residence"
                    value={field.value}
                    onChange={field.onChange}
                    backgroundColor="transparent"
                    activeColor={Colors.Gold}
                    search
                  />
                )}
              />
            </View>
          </View>
          <ControllableInput
            control={control}
            name="voucher_code"
            customContainerStyle={styles.inputContainer}
            placeholder="Invitation Code"
            placeholderTextColor={Colors.Dark300}
            suffix={null}
            prefix={null}
            isPlaceholderDotsHidden
            style={styles.placeholderStyle}
          />

          <Button
            title="Sign up"
            onPress={handleSubmit(onSubmit)}
            lineHeight={19}
            color="White"
          />
          <View style={styles.descContainer}>
            <Text color="Dark" fontSize={14} fontFamily="Poppins400">
              Already have an account ?
              <TextLink
                href="auth"
                color="Dark"
                text="Login"
                spaceTop={Spacing.x4}
              />
            </Text>
          </View>
        </View>
      </View>
    </ScreenWrapper>
  );
}

export default Register;
