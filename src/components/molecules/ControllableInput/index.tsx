import { Controller, Control, RegisterOptions } from "react-hook-form";
import PureInput from "@/components/atoms/PureInput";
import { InputFieldProps } from "@/components/atoms/PureInput/types";

interface ControllableInputProps extends InputFieldProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>;
  name: string;
  rules?: Omit<
    RegisterOptions<any>,
    "valueAsNumber" | "valueAsDate" | "setValueAs"
  >;
}

export default function ControllableInput({
  control,
  name,
  rules,
  ...otherProps
}: ControllableInputProps) {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, onBlur, value }, fieldState }) => (
        <PureInput
          onChangeText={onChange}
          onBlur={onBlur}
          value={value}
          error={fieldState.error?.message}
          {...otherProps}
        />
      )}
    />
  );
}
