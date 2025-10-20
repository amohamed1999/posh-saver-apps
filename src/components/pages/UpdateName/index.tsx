import { ScrollView, View } from "react-native";
import React, { useEffect } from "react";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import styles from "./styles";
import ControllableInput from "@/components/molecules/ControllableInput";
import Colors from "@/constants/Colors";
import { useForm } from "react-hook-form";
import {
  useGetCustomersQuery,
  useUpdateCustomerMutation,
} from "@/apis/services/customers";
import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";
import Toast from "react-native-toast-message";
import HandleErrors from "@/utils/handleErrors";
import { router } from "expo-router";

const UpdateName = () => {
  const { data: userData, isLoading: isUpdateCustomerLoading } =
    useGetCustomersQuery({ page_size: 1 });
  const [updateCustomer] = useUpdateCustomerMutation();

  const { control, setValue, handleSubmit } = useForm();
  useEffect(() => {
    setValue("first_name", userData?.results?.[0]?.first_name);
    setValue("last_name", userData?.results?.[0]?.last_name);
  }, []);
  const onSubmit = (data: any) => {
    const customerData = {
      first_name: data.first_name,
      last_name: data.last_name,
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
          <View style={styles.nameContainer}>
            <Text
              color="Dark"
              fontFamily="Poppins400"
              fontSize={14}
              lineHeight={21}
            >
              First Name{" "}
            </Text>
            <View style={{ width: "100%" }}>
              <ControllableInput
                prefix={null}
                control={control}
                name="first_name"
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
          </View>

          <View style={styles.nameContainer}>
            <Text
              color="Dark"
              fontFamily="Poppins400"
              fontSize={14}
              lineHeight={21}
            >
              Last Name
            </Text>
            <View style={{ width: "100%" }}>
              <ControllableInput
                prefix={null}
                control={control}
                name="last_name"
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
