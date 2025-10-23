import {
  View,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
} from "react-native";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import Text from "@/components/atoms/Text";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import { Dropdown } from "react-native-element-dropdown";
import * as DocumentPicker from "expo-document-picker";
import { Feather } from "@expo/vector-icons";
import Button from "@/components/atoms/Button";
import styles from "./styles";
import Colors from "@/constants/Colors";
import { useCreateInvoiceMutation } from "@/apis/services/invoice";
import { useGetCurrenciesQuery } from "@/apis/services/currency";

type FormValues = {
  amount: string;
  currency: string;
  file: any;
};

export default function UploadYourInvoice() {
  const { data: currencies } = useGetCurrenciesQuery();
  const [createInvoice, { isLoading, isSuccess, isError }] =
    useCreateInvoiceMutation();

  const [fileName, setFileName] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    defaultValues: {
      amount: "",
      currency: "GBP",
      file: null,
    },
  });

  const handlePick = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: [
        "image/png",
        "image/jpeg",
        "image/jpg",
        "image/gif",
        "image/svg+xml",
      ],
    });

    if (!result.canceled) {
      const file = result.assets[0];
      setFileName(file.name);
      setValue("file", file, { shouldValidate: true });
    }
  };

  const onSubmit = async (data: FormValues) => {
    try {
      const formData = new FormData();

      formData.append("amount", data.amount);

      formData.append("currency", data.currency);

      if (data.file) {
        formData.append("invoice_attachments", {
          uri: data.file.uri,
          type: data.file.mimeType || "image/jpeg",
          name: data.file.name,
        } as any);
      }

      const res = await createInvoice(formData).unwrap();

      console.log("✅ Success:bla bla bla bla", res);
      reset();
      setFileName(null);
    } catch (err) {
      console.error("❌ Error:", err);
    }
  };

  return (
    <ScreenWrapper>
      <PageTitleHeader showSecondaryHeader />

      {/* ===== Invoice Details ===== */}
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
        <ScrollView style={{ flex: 1 }}>
          <View style={styles.container}>
            <View style={styles.content}>
              <Text
                fontFamily="Poppins600"
                fontSize={16}
                lineHeight={24}
                color="Dark100"
              >
                Invoice Details
              </Text>

              {/* <View style={styles.firstDrowpdwon}>
             <Text
                  fontFamily="Poppins400"
                 fontSize={14}
                lineHeight={21}
                  color="Dark200"
                >
                   Select Brand/Merchant
                </Text>
    
                 <Dropdown
                 style={styles.dropdown}
                  data={data}
                  labelField="label"
                   valueField="value"
                 placeholderStyle={styles.placeholderStyle}
                  placeholder="Choose a brand"
                   value={value}
                 itemTextStyle={styles.itemTextStyle}
              
               />
             </View>  */}

              <View style={styles.secondDrowpdwon}>
                <View style={styles.Amount}>
                  <Text
                    fontFamily="Poppins400"
                    fontSize={14}
                    lineHeight={21}
                    color="Dark200"
                  >
                    Invoice Amount
                  </Text>

                  <Controller
                    control={control}
                    name="amount"
                    rules={{ required: "Amount is required" }}
                    render={({ field: { onChange, value } }) => (
                      <TextInput
                        style={[
                          styles.input,
                          errors.amount && { borderColor: "red" },
                        ]}
                        keyboardType="numeric"
                        placeholder="0.00"
                        placeholderTextColor="#1D2433A6"
                        value={value}
                        onChangeText={onChange}
                      />
                    )}
                  />
                  {errors.amount && (
                    <Text
                      color="Danger700"
                      fontFamily="Poppins400"
                      fontSize={12}
                    >
                      {errors.amount.message}
                    </Text>
                  )}
                </View>

                <View style={styles.Currency}>
                  <Text
                    fontFamily="Poppins400"
                    fontSize={14}
                    lineHeight={21}
                    color="Dark200"
                  >
                    Currency
                  </Text>

                  <Controller
                    control={control}
                    name="currency"
                    rules={{ required: "Currency is required" }}
                    render={({ field: { onChange, value } }) => (
                      <Dropdown
                        style={[
                          styles.dropdown,
                          errors.currency && { borderColor: "red" },
                        ]}
                        data={
                          currencies
                            ? Object.keys(currencies).map((key) => ({
                                label: key,
                                value: key,
                              }))
                            : []
                        }
                        labelField="label"
                        valueField="value"
                        placeholderStyle={styles.placeholderStyle}
                        placeholder="EGP"
                        value={value}
                        itemTextStyle={styles.itemTextStyle}
                        onChange={(item) => onChange(item.value)}
                      />
                    )}
                  />
                  {errors.currency && (
                    <Text
                      color="Danger700"
                      fontFamily="Poppins400"
                      fontSize={12}
                    >
                      {errors.currency.message}
                    </Text>
                  )}
                </View>
              </View>
            </View>
          </View>

          <View style={styles.container}>
            <View style={styles.content}>
              <View style={styles.containerupload}>
                <Text
                  color="Dark100"
                  fontFamily="Poppins600"
                  fontSize={16}
                  lineHeight={24}
                >
                  Upload Invoice File
                </Text>

                <Controller
                  control={control}
                  name="file"
                  rules={{ required: "Invoice file is required" }}
                  render={({ field: { value } }) => (
                    <>
                      <TouchableOpacity
                        style={styles.uploadBox}
                        onPress={handlePick}
                      >
                        <Feather name="upload" size={32} color="#102925" />
                        <Text
                          color="Primary300"
                          fontFamily="Poppins600"
                          fontSize={14}
                          lineHeight={24}
                        >
                          Click to upload
                        </Text>
                        <Text
                          color="slateGray"
                          fontFamily="Poppins400"
                          fontSize={12}
                          lineHeight={18}
                        >
                          SVG, PNG, JPG or GIF (max. 800x400px)
                        </Text>
                      </TouchableOpacity>

                      {fileName && (
                        <View style={styles.file}>
                          <Text style={styles.fileName}>{fileName}</Text>
                          <Text
                            style={styles.delete}
                            onPress={() => {
                              setFileName(null);
                              setValue("file", null, { shouldValidate: true });
                            }}
                          >
                            Delete
                          </Text>
                        </View>
                      )}

                      {errors.file?.message && (
                        <Text
                          color="Danger700"
                          fontFamily="Poppins400"
                          fontSize={12}
                        >
                          {errors.file.message as string}
                        </Text>
                      )}
                    </>
                  )}
                />
              </View>
            </View>
          </View>

          <View style={styles.container}>
            <View style={styles.content}>
              <Button
                title="Submit Invoice"
                fontFamily="Poppins600"
                fontSize={16}
                backgroundColor={Colors.Primary300}
                color="Neutral0"
                buttonCustomStyle={styles.btn}
                onPress={handleSubmit(onSubmit)}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
}
