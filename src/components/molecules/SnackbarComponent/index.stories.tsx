/* eslint-disable react-hooks/rules-of-hooks */
import type { Meta, StoryObj } from "@storybook/react";
import Toast from "react-native-toast-message";
import { useEffect } from "react";
import SnackbarComponent from ".";

const SnackbarComponentMeta: Meta<typeof SnackbarComponent> = {
  title: "Molecules/SnackbarComponent",
  component: SnackbarComponent,
};

export default SnackbarComponentMeta;

const ToastData = { autoHide: false, text1: "Title", text2: "Description" };

export const Success: StoryObj<typeof SnackbarComponent> = {
  args: {},
  decorators: (Story) => {
    useEffect(() => {
      Toast.show({
        type: "success",
        ...ToastData,
      });
    }, []);

    return <Story />;
  },
};

export const Error: StoryObj<typeof SnackbarComponent> = {
  args: {},
  decorators: (Story) => {
    useEffect(() => {
      Toast.show({
        type: "error",
        ...ToastData,
      });
    }, []);

    return <Story />;
  },
};
