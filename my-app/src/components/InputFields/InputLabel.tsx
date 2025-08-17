import React from "react";

interface InputLabelProps {
  label?: string;
}

const InputLabel: React.FC<InputLabelProps> = ({ label }) => {
  if (!label) return null;
  return <label className="text-sm font-medium">{label}</label>;
};

export default InputLabel;
