import React from "react";
import {
  Card,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import { RequisiteTypeSelectorProps } from "./types";

export const RequisiteTypeSelector: React.FC<RequisiteTypeSelectorProps> = ({
  value,
  onChange,
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value as "card" | "contract");
  };

  return (
    <Card className="requisite-type-selector">
      <FormControl component="fieldset" fullWidth>
        <RadioGroup
          row
          value={value}
          onChange={handleChange}
          aria-label="Тип реквизитов"
        >
          <FormControlLabel
            value="card"
            control={<Radio />}
            label="Номер карты"
          />
          <FormControlLabel
            value="contract"
            control={<Radio />}
            label="Номер договора"
          />
        </RadioGroup>
      </FormControl>
    </Card>
  );
};

