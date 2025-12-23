import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import { AmountCard } from "../AmountCard";
import { ProgressRow } from "../ProgressRow";
import { AmountsSectionProps } from "./types";

export const AmountsSection: React.FC<AmountsSectionProps> = ({ config }) => {
  const { fields, progress } = config;

  return (
    <Box>
      <Typography variant="h6" className="section-title">
        Объемы
      </Typography>
      <Stack direction="row" alignItems="baseline" spacing={2} className="amounts-section-labels">
        {fields.map((field, index) => (
          <Typography
            key={field.id}
            variant="caption"
            color="text.secondary"
            className={`flex-1 ${index === 0 ? "label-left" : "label-right"}`}
          >
            {field.label}
          </Typography>
        ))}
      </Stack>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1.5}
        className="amounts-section-cards"
      >
        {fields.map((field) => (
          <Box key={field.id} className="flex-1">
            <AmountCard
              title={field.currency}
              currency=""
              amount={field.amount}
              selected={field.selected}
              onDecrease={field.onDecrease}
              onIncrease={field.onIncrease}
            />
          </Box>
        ))}
      </Stack>
      {progress && (
        <Stack spacing={0.5}>
          <ProgressRow bars={progress.bars} />
          {progress.labels && progress.labels.length > 0 && (
            <Stack direction="row" spacing={1}>
              {progress.labels.map((label, index) => (
                <Box key={index} sx={{ flex: 1, display: "flex", justifyContent: "center" }}>
                  <Typography variant="caption">{label}</Typography>
                </Box>
              ))}
            </Stack>
          )}
        </Stack>
      )}
    </Box>
  );
};
