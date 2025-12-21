import React from "react";
import { Box, Stack, Typography, Checkbox } from "@mui/material";
import { RequisiteTypeSelector } from "../RequisiteTypeSelector";
import { DetailField } from "../DetailField";
import { RequisitesSectionProps } from "./types";

export const RequisitesSection: React.FC<RequisitesSectionProps> = ({
  requisiteType,
  onRequisiteTypeChange,
  saveRequisites,
  onSaveRequisitesChange,
  cardNumber = "",
  ownerName = "",
  address = "",
  onCardNumberChange,
  onOwnerNameChange,
  onAddressChange,
}) => {
  const handleSaveRequisitesChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onSaveRequisitesChange(event.target.checked);
  };

  return (
    <Box>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        className="section-header"
      >
        <Typography variant="h6">Реквизиты</Typography>
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography variant="body2" color="text.secondary">
            Сохранить реквизиты
          </Typography>
          <Checkbox
            checked={saveRequisites}
            onChange={handleSaveRequisitesChange}
            inputProps={{ "aria-label": "Сохранить" }}
          />
        </Stack>
      </Stack>

      <RequisiteTypeSelector value={requisiteType} onChange={onRequisiteTypeChange} />

      <Stack spacing={1.2} className="section-fields">
        <DetailField label="Номер карты" value={cardNumber} onChange={onCardNumberChange} />
        <DetailField label="ФИО владельца" value={ownerName} onChange={onOwnerNameChange} />
        <DetailField label="Адрес" value={address} onChange={onAddressChange} />
      </Stack>
    </Box>
  );
};
