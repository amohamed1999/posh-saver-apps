import CardWithRenew from "@/components/organisms/CardWithRenew";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import { ScrollView, TouchableOpacity, View } from "react-native";
import {
  useGetCustomersQuery,
  useUpdateCustomerMutation,
} from "@/apis/services/customers";
import { Customer } from "@/apis/types/customers";
import { isValidPhoneNumber, parsePhoneNumber } from "react-phone-number-input";
import { Controller, useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import HandleErrors from "@/utils/handleErrors";
import Toast from "react-native-toast-message";
import { Dropdown } from "react-native-element-dropdown";
import Colors from "@/constants/Colors";
import ControllableInput from "@/components/molecules/ControllableInput";
import Icon from "@/components/atoms/IconOld";
import Button from "@/components/atoms/Button";
import { useGetAllCountriesQuery } from "@/apis/services/countries";
import { AllCountriesItem } from "@/apis/types/countries";
import Text from "@/components/atoms/Text";
import LoadingComponent from "@/components/atoms/LoadingComponent";
import BottomSheet from "@/components/organisms/BottomSheet";
import PureInput from "@/components/atoms/PureInput";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import styles from "./styles";

export default function ProfileDetails() {
  const { data: userData, isLoading: isUpdateCustomerLoading } =
    useGetCustomersQuery({ page_size: 1 });

  const [editTarget, setEditTarget] = useState<string>("");
  const [isEditVisible, setIsEditVisible] = useState<boolean>(false);

  const [updateCustomer] = useUpdateCustomerMutation();
  const { data: countries } = useGetAllCountriesQuery();

  const TITLES = [
    { label: "Mr", value: "Mr" },
    { label: "Mrs", value: "Mrs" },
    { label: "Ms", value: "Ms" },
  ];

  const { control, setValue, handleSubmit } = useForm();

  useEffect(() => {
    setValue("first_name", userData?.results?.[0]?.first_name);
    setValue("last_name", userData?.results?.[0]?.last_name);
    setValue("title", userData?.results?.[0]?.title);
    setValue("email", userData?.results?.[0]?.email);
    setValue("country", String(userData?.results?.[0]?.country));
    setValue("country_name", userData?.results?.[0]?.country_name);
    setValue(
      "residential_country",
      String(userData?.results?.[0]?.residential_country)
    );
    setValue(
      "residential_country_name",
      userData?.results?.[0]?.residential_country_name
    );
    setValue("mobile", userData?.results?.[0]?.mobile);
  }, [userData, isEditVisible]);

  const onSubmit = (data: any) => {
    if (userData?.results[0].id) {
      const customerData: Partial<
        Omit<Customer, "created_on" | "modified_on" | "id" | "notes" | "status">
      > = {
        ...data,
        mobile_code: parsePhoneNumber(data.mobile)
          ?.formatInternational()
          .split(" ")[0],
        mobile_code_char: parsePhoneNumber(data.mobile)?.country,
        mobile: parsePhoneNumber(data.mobile)
          ?.formatInternational()
          .split(" ")
          .slice(1)
          .join(""),
        country: Number(data.country),
        residential_country: Number(data.residential_country),
      };

      updateCustomer([String(userData?.results[0].id), customerData])
        .unwrap()
        .then(() => {
          Toast.show({
            type: "success",
            text1: `Your data has been updated successfully!`,
          });
        })
        .catch(HandleErrors);
    } else {
      Toast.show({
        type: "error",
        text1: `Something went wrong!`,
      });
    }

    setIsEditVisible(false);
    setEditTarget("");
  };

  const accountData = [
    {
      label: "Name",
      value: `${userData?.results?.[0]?.title ?? ""} ${userData?.results?.[0]?.first_name ?? ""} ${userData?.results?.[0]?.last_name ?? ""}`,
      editeInputs: (
        <View>
          <Controller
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
                onChange={(item) => field.onChange(item.value)}
              />
            )}
          />
          <View style={styles.nameInputsContainer}>
            <ControllableInput
              prefix={<Icon name="profile" color={Colors.Dark100} size={10} />}
              control={control}
              name="first_name"
              rules={{
                required: "First Name is required",
              }}
              customContainerStyle={styles.inputContainer}
              placeholder="First Name"
              style={styles.placeholderStyle}
              placeholderTextColor={Colors.Dark100}
              suffix={null}
              isPlaceholderDotsHidden
            />
            <ControllableInput
              prefix={<Icon name="profile" color={Colors.Dark100} size={10} />}
              control={control}
              name="last_name"
              rules={{
                required: "Last Name is required",
              }}
              customContainerStyle={styles.inputContainer}
              placeholder="Last Name"
              style={styles.placeholderStyle}
              placeholderTextColor={Colors.Dark100}
              suffix={null}
              isPlaceholderDotsHidden
            />
          </View>

          <Button
            title="Submit"
            lineHeight={19}
            onPress={handleSubmit(onSubmit)}
            buttonCustomStyle={styles.btn}
          />
        </View>
      ),
    },
    {
      label: "Mobile",
      value: userData?.results?.[0]?.mobile ?? "",
      editeInputs: (
        <View>
          <Controller
            control={control}
            name="mobile"
            rules={{
              validate: (value) =>
                !isValidPhoneNumber(String(value).split(" ").join(""))
                  ? "Invalid phone number"
                  : true,
              required: "Phone Number is required",
            }}
            render={({ field: { onChange, onBlur, value }, fieldState }) => (
              <PureInput
                prefix={<Icon name="phone" color={Colors.Dark100} size={15} />}
                onChangeText={onChange}
                onBlur={onBlur}
                value={
                  !Number.isNaN(Number(String(value).split(" ").join("")))
                    ? String(value).includes("+")
                      ? parsePhoneNumber(String(value))?.formatInternational()
                      : parsePhoneNumber(
                          `+${String(value)}`
                        )?.formatInternational()
                    : value
                }
                error={fieldState.error?.message}
                customContainerStyle={styles.inputContainer}
                style={styles.placeholderStyle}
                placeholder="Phone Number (must start with country code)"
                placeholderTextColor={Colors.White}
                suffix={null}
                isPlaceholderDotsHidden
              />
            )}
          />

          <Button
            title="Submit"
            lineHeight={19}
            onPress={handleSubmit(onSubmit)}
            buttonCustomStyle={styles.btn}
          />
        </View>
      ),
    },
    {
      label: "E-mail",
      value: userData?.results?.[0]?.email ?? "",
      editeInputs: (
        <View>
          <ControllableInput
            prefix={<Icon name="mail" color={Colors.Dark100} size={15} />}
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
            placeholderTextColor={Colors.White}
            suffix={null}
            isPlaceholderDotsHidden
            style={styles.placeholderStyle}
          />

          <Button
            title="Submit"
            lineHeight={19}
            onPress={handleSubmit(onSubmit)}
            buttonCustomStyle={styles.btn}
          />
        </View>
      ),
    },
    {
      label: "Country",
      value: userData?.results?.[0]?.country_name ?? "",
      editeInputs: (
        <View>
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
                onChange={(itemObj) => {
                  field.onChange(itemObj.value);
                  setValue("country_name", itemObj.label);
                }}
                backgroundColor="transparent"
                activeColor={Colors.Neutral200}
                search
              />
            )}
          />

          <Button
            title="Submit"
            lineHeight={19}
            onPress={handleSubmit(onSubmit)}
          />
        </View>
      ),
    },
    {
      label: "Residence",
      value: userData?.results?.[0]?.residential_country_name ?? "",
      editeInputs: (
        <View>
          <Controller
            control={control}
            name="residential_country"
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
                onChange={(itemObj) => {
                  field.onChange(itemObj.value);
                  setValue("residential_country_name", itemObj.label);
                }}
                backgroundColor="transparent"
                activeColor={Colors.Neutral200}
                search
              />
            )}
          />

          <Button
            title="Submit"
            lineHeight={19}
            onPress={handleSubmit(onSubmit)}
          />
        </View>
      ),
    },
  ];

  return (
    <ScreenWrapper>
      <PageTitleHeader showSecondaryHeader />
      <Text
        color="Dark100"
        fontFamily="playfair600"
        fontWeight={600}
        fontSize={18}
        lineHeight={27}
        style={styles.title}
      >
        You are currently on the{" "}
        {userData?.results[0]?.cards[0]?.membership?.name} Plan.
      </Text>
      <View style={styles.cardContainer}>
        <CardWithRenew />
      </View>
      <Text
        color="Dark100"
        fontFamily="playfair600"
        fontWeight={500}
        fontSize={18}
        lineHeight={27}
        style={styles.detailstitle}
      >
        Your Account Details
      </Text>
      <ScrollView>
        {accountData.map((data, idx) => (
          <View key={idx}>
            <View style={styles.detailsItemContainer}>
              <View style={styles.detailsItem}>
                <Text
                  color="Dark100"
                  fontSize={14}
                  lineHeight={21}
                  fontWeight={600}
                >
                  {data.label}
                </Text>
                <Text
                  color="Dark300"
                  fontSize={14}
                  lineHeight={21}
                  fontWeight={300}
                >
                  {data.value}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => {
                  setEditTarget(data.label);
                  setIsEditVisible(true);
                }}
              >
                <Icon name="edit" size={24} color={Colors.Dark300} />
              </TouchableOpacity>
            </View>
            {idx !== accountData.length - 1 && <View style={styles.line} />}
          </View>
        ))}
      </ScrollView>
      <BottomSheet isVisible={isEditVisible} setVisible={setIsEditVisible}>
        {isUpdateCustomerLoading ? (
          <LoadingComponent />
        ) : (
          accountData.find((item) => item.label === editTarget)?.editeInputs
        )}
      </BottomSheet>
    </ScreenWrapper>
  );
}
