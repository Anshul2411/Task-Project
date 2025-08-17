import React from "react";

interface InputHelperProps {
  helperText?: string;
  errorMessage?: string;
  invalid?: boolean;
}

const InputHelper: React.FC<InputHelperProps> = ({ helperText, errorMessage, invalid }) => {
  return (
    <>
      {helperText && !invalid && (
        <span className="text-xs text-gray-500">{helperText}</span>
      )}
      {invalid && errorMessage && (
        <span className="text-xs text-red-500">{errorMessage}</span>
      )}
    </>
  );
};

export default InputHelper;
