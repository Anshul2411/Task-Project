import React, { useState } from "react";
import clsx from "clsx";

interface InputControlProps {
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
  loading?: boolean;
}

const sizeClasses = {
  sm: "text-sm px-2 py-1",
  md: "text-base px-3 py-2",
  lg: "text-lg px-4 py-3",
};

const variantClasses = {
  filled: "bg-gray-100 border border-transparent focus:border-blue-500",
  outlined: "border border-gray-300 focus:border-blue-500",
  ghost: "bg-transparent border-b border-gray-300 focus:border-blue-500",
};

const InputControl: React.FC<InputControlProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  variant = "outlined",
  size = "md",
  type = "text",
  clearable = false,
  loading = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <div className="relative flex items-center w-full">
        <input
          type={type === "password" && showPassword ? "text" : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled || loading}
          className={clsx(
            "w-full rounded-lg focus:ring-2 focus:ring-blue-400 outline-none transition",
            sizeClasses[size],
            variantClasses[variant],
            invalid && "border-red-500 ring-red-300",
            (disabled || loading) && "bg-gray-200 cursor-not-allowed text-gray-500"
          )}
        />

        {/* Loading Spinner */}
        {loading && (
          <div className="absolute right-2 animate-spin">
            ⟳
          </div>
        )}

        {/* Clear Button */}
        {clearable && value && !disabled && !loading && (
          <button
            type="button"
            onClick={() =>
              onChange?.({ target: { value: "" } } as React.ChangeEvent<HTMLInputElement>)
            }
            className={clsx(
              "absolute text-gray-500 hover:text-black text-sm",
              type === "password" ? "right-8" : "right-2"
            )}
          >
            ✕
          </button>
        )}

        {/* Password Toggle */}
        {type === "password" && !loading && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-2 text-gray-500 hover:text-black text-sm"
          >
            {showPassword ? "🙈" : "👁"}
          </button>
        )}
      </div>
      
      {/* Helper Text or Error Message */}
      {(helperText || errorMessage) && (
        <p className={clsx(
          "text-sm mt-1",
          errorMessage ? "text-red-600" : "text-gray-500"
        )}>
          {errorMessage || helperText}
        </p>
      )}
    </div>
  );
};

export default InputControl;