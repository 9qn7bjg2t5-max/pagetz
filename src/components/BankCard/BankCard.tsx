import React from "react";
import { Card, Stack, Avatar, Box, Typography } from "@mui/material";
import { KeyboardArrowDown } from "@mui/icons-material";
import { BankCardProps } from "../../model/types";

export const BankCard: React.FC<BankCardProps> = ({ bankName, exchangeRate, icon, onClick }) => {
  return (
    <Card className={onClick ? "bank-card" : "bank-card-default"} onClick={onClick}>
      <Stack direction="row" alignItems="center" spacing={1.5}>
        <Avatar className={icon ? "" : "bank-card-avatar"}>{icon ?? "P"}</Avatar>
        <Box flexGrow={1}>
          <Typography variant="body1" fontWeight={600}>
            {bankName}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {exchangeRate}
          </Typography>
        </Box>
        <KeyboardArrowDown color="action" />
      </Stack>
    </Card>
  );
};
