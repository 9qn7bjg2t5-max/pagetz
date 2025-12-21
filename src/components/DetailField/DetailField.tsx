import React from "react";
import { TextField, InputAdornment, IconButton } from "@mui/material";
import { EditOutlined } from "@mui/icons-material";
import { DetailFieldProps } from "./types";

export const DetailField: React.FC<DetailFieldProps> = ({
  label,
  value = "",
  onChange,
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(event.target.value);
  };

  return (
    <TextField
      placeholder={label}
      value={value}
      onChange={handleChange}
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <IconButton size="small" aria-label={`${label} edit`}>
              <EditOutlined fontSize="small" />
            </IconButton>
          </InputAdornment>
        ),
      }}
    />
  );
};

