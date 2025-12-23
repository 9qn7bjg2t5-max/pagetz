import React from "react";
import { Card, Typography, IconButton, Stack } from "@mui/material";
import { EditOutlined } from "@mui/icons-material";
import { DetailFieldProps } from "./types";

export const DetailField: React.FC<DetailFieldProps> = ({
  label,
  value = "",
  onChange,
  emptyLabelColor,
}) => {
  const displayText = value || label;
  const isEmpty = !value;

  return (
    <Card
      sx={{
        backgroundColor: "var(--color-background-paper)",
        borderRadius: "8px",
        padding: "14px",
        boxShadow: "none",
      }}
    >
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography
          variant="body1"
          sx={{
            color: isEmpty
              ? emptyLabelColor || "var(--color-text-secondary)"
              : "var(--color-text-primary)",
            flex: 1,
          }}
        >
          {displayText}
        </Typography>
        <IconButton
          size="small"
          aria-label={`${label} edit`}
          sx={{
            marginLeft: 1,
            padding: "4px",
          }}
        >
          <EditOutlined fontSize="small" />
        </IconButton>
      </Stack>
    </Card>
  );
};
