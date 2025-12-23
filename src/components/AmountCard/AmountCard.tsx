import React from "react";
import { Card, Stack, Typography, IconButton } from "@mui/material";
import { AddRounded, RemoveRounded } from "@mui/icons-material";
import { AmountCardProps } from "./types";

export const AmountCard: React.FC<AmountCardProps> = ({
  title,
  currency,
  amount,
  selected = false,
  onDecrease,
  onIncrease,
}) => {
  return (
    <Card className={`amount-card ${selected ? "selected" : ""}`}>
      <Stack spacing={1}>
        <Stack direction="row" alignItems="center" justifyContent="center" spacing={1}>
          <Typography variant="caption" color="text.secondary">
            {title}
          </Typography>
          {currency && (
            <Typography variant="caption" color="text.secondary">
              {currency}
            </Typography>
          )}
        </Stack>
        <Stack direction="row" alignItems="center" spacing={1}>
          <IconButton size="small" aria-label="minus" onClick={onDecrease} disabled={!onDecrease}>
            <RemoveRounded fontSize="small" sx={{ color: "rgba(0, 0, 0, 1)" }} />
          </IconButton>
          <Typography variant="h5" component="div" className="flex-grow">
            {amount}
          </Typography>
          <IconButton size="small" aria-label="plus" onClick={onIncrease} disabled={!onIncrease}>
            <AddRounded fontSize="small" />
          </IconButton>
        </Stack>
      </Stack>
    </Card>
  );
};
