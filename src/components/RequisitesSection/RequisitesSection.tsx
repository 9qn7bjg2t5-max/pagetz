import React from "react";
import {
  Box,
  Stack,
  Typography,
  Checkbox,
  Card,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import { EditOutlined } from "@mui/icons-material";
import { IconButton } from "@mui/material";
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

  const handleRequisiteTypeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onRequisiteTypeChange(event.target.value as "card" | "contract");
  };

  return (
    <Box sx={{ marginTop: "15px" }}>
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

      {/* Первый блок: радиокнопки и номер карты в одном блоке */}
      <Card
        sx={{
          backgroundColor: "var(--color-background-paper)",
          borderRadius: "8px",
          padding: "14px",
          boxShadow: "none",
          marginBottom: "12px",
        }}
      >
        <FormControl component="fieldset" fullWidth>
          <RadioGroup
            row
            value={requisiteType}
            onChange={handleRequisiteTypeChange}
            aria-label="Тип реквизитов"
          >
            <FormControlLabel value="card" control={<Radio />} label="Номер карты" />
            <FormControlLabel value="contract" control={<Radio />} label="Номер договора" />
          </RadioGroup>
        </FormControl>
        <Box sx={{ marginTop: "12px" }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Typography
              variant="body1"
              sx={{
                color: "var(--color-text-primary)",
                flex: 1,
              }}
            >
              {cardNumber || "Номер карты"}
            </Typography>
            <IconButton
              size="small"
              aria-label="Номер карты edit"
              sx={{
                marginLeft: 1,
                padding: "4px",
              }}
            >
              <EditOutlined fontSize="small" />
            </IconButton>
          </Stack>
        </Box>
      </Card>

      {/* Остальные поля */}
      <Stack spacing={1.2} className="section-fields">
        <DetailField
          label="ФИО владельца"
          value={ownerName}
          onChange={onOwnerNameChange}
          emptyLabelColor="var(--color-text-primary)"
        />
        <DetailField
          label="Адрес"
          value={address}
          onChange={onAddressChange}
          emptyLabelColor="var(--color-text-primary)"
        />
      </Stack>
    </Box>
  );
};
