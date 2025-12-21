import React from "react";
import { Stack, Typography, Box } from "@mui/material";
import { WithdrawalMethodSelector } from "../WithdrawalMethodSelector";
import { BankCard } from "../BankCard";
import { WithdrawalMethodSectionProps } from "./types";

export const WithdrawalMethodSection: React.FC<WithdrawalMethodSectionProps> = ({
  method,
  onMethodChange,
  selectedBank,
  onBankClick,
}) => {
  return (
    <Box>
      <Typography variant="h6" className="section-title">
        Способ вывода
      </Typography>
      <Stack spacing={1.5}>
        <WithdrawalMethodSelector value={method} onChange={onMethodChange} />
        {selectedBank && (
          <BankCard
            bankName={selectedBank.bankName}
            exchangeRate={selectedBank.exchangeRate}
            icon={selectedBank.icon}
            onClick={onBankClick}
          />
        )}
      </Stack>
    </Box>
  );
};
