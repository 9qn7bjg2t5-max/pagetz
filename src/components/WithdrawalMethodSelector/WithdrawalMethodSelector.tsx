import React from "react";
import { ToggleButtonGroup, ToggleButton } from "@mui/material";
import { WithdrawalMethodSelectorProps } from "./types";

export const WithdrawalMethodSelector: React.FC<WithdrawalMethodSelectorProps> = ({ value, onChange }) => {
  const handleChange = (_: React.MouseEvent<HTMLElement>, newValue: string | null) => {
    if (newValue) {
      onChange(newValue as "banks" | "cash" | "courier");
    }
  };

  return (
    <ToggleButtonGroup exclusive value={value} onChange={handleChange} aria-label="Способ вывода">
      <ToggleButton value="banks">Банки</ToggleButton>
      <ToggleButton value="cash">Наличные</ToggleButton>
      <ToggleButton value="courier">Курьер</ToggleButton>
    </ToggleButtonGroup>
  );
};
