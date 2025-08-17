import React from "react";
import InputLabel from "./InputLabel";
import InputHelper from "./InputHelper";
import InputControl from "./InputControl";

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: "text" | "password";
  clearable?: boolean;
}

const InputField: React.FC<InputFieldProps> = (props) => {
  return (
    <div className="w-full flex flex-col space-y-1">
      <InputLabel label={props.label} />
      <InputControl {...props} />
      <InputHelper
        helperText={props.helperText}
        errorMessage={props.errorMessage}
        invalid={props.invalid}
      />
    </div>
  );
};

export default InputField;
