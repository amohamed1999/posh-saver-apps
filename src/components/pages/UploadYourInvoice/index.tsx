import { View, TextInput, TouchableOpacity } from "react-native";
import { useState } from "react";
import Text from "@/components/atoms/Text";
import PageTitleHeader from "@/components/molecules/PageTitleHeader";
import ScreenWrapper from "@/components/templates/ScreenWrapper";
import { Dropdown } from "react-native-element-dropdown";
import * as DocumentPicker from "expo-document-picker";
import { Feather } from "@expo/vector-icons";
import Button from "@/components/atoms/Button";
import styles from "./styles";
import Colors from "@/constants/Colors";
export default function UploadYourInvoice() {
const [value, setValue] = useState(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const data = [
    { label: "nooon", value: "nooon" },
    { label: "Amazon", value: "Amazon" },
  ];

  const data2 = [
    { label: "EGP", value: "EGP" },
    { label: "USD", value: "USD" },
  ];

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
    }
  };
  return (
    <ScreenWrapper>
          <PageTitleHeader showSecondaryHeader />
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
    
              <View style={styles.firstDrowpdwon}>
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
                  onChange={(item) => {
                    setValue(item.value);
                  }}
                />
              </View>
    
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
                  <TextInput
                    style={styles.input}
                    keyboardType="numeric"
                    placeholder="0.00"
                    placeholderTextColor="#1D2433A6"
                  />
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
                  <Dropdown
                    style={styles.dropdown}
                    data={data2}
                    labelField="label"
                    valueField="value"
                    placeholderStyle={styles.placeholderStyle}
                    placeholder="EGP"
                    value={value}
                    itemTextStyle={styles.itemTextStyle}
                    onChange={(item) => {
                      setValue(item.value);
                    }}
                  />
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
    
                <TouchableOpacity style={styles.uploadBox} onPress={handlePick}>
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
                    <Text style={styles.delete} onPress={() => setFileName(null)}>
                      Delete
                    </Text>
                  </View>
                )}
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
              />
            </View>
          </View>
        </ScreenWrapper>
  )
}
