import { ScrollView, View } from "react-native";
import React, { useEffect } from "react";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import styles from "./styles";
import ControllableInput from "@/components/molecules/ControllableInput";
import Colors from "@/constants/Colors";
import Icon from "@/components/atoms/Icon";
import { useForm } from "react-hook-form";
import { useGetCustomersQuery } from "@/apis/services/customers";
import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";

const UpdateEmailAddress = () => {
  const { data: userData, isLoading: isUpdateCustomerLoading } =
    useGetCustomersQuery({ page_size: 1 });

  const { control, setValue, handleSubmit } = useForm();
  useEffect(() => {
    setValue("email", userData?.results?.[0]?.email);
  }, []);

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
              Email address
            </Text>
            <View style={{ width: "100%" }}>
              <ControllableInput
                control={control}
                prefix={null}
                name="email"
                editable={false}
                rules={{
                  validate: (value) =>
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
            </View>
          </View>

          <View style={styles.nameContainer}>
            <Text
              color="Dark"
              fontFamily="Poppins400"
              fontSize={14}
              lineHeight={21}
            >
              Enter the new email address
            </Text>
            <View style={{ width: "100%" }}>
              <ControllableInput
                control={control}
                prefix={null}
                name="Nemail"
                editable={false}
                rules={{
                  validate: (value) =>
                    /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/.test(
                      value
                    )
                      ? true
                      : "Invalid Email",
                  required: "Email is required",
                }}
                customContainerStyle={styles.inputContainer}
                placeholder="Entered text"
                placeholderTextColor={Colors.Dark300}
                suffix={null}
                isPlaceholderDotsHidden
                style={styles.placeholderStyle}
              />
            </View>
          </View>

          <Button
            title="Save changes"
            // onPress={handleSubmit(onSubmit)}
            lineHeight={19}
            color="White"
          />
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

export default UpdateEmailAddress;
