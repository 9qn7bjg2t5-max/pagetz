import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import { AmountCard } from "../AmountCard";
import { ProgressRow } from "../ProgressRow";
import { AmountsSectionProps } from "./types";

export const AmountsSection: React.FC<AmountsSectionProps> = ({
  giveAmount,
  receiveAmount,
  giveCurrency,
  receiveCurrency,
  giveSelected = false,
  onGiveDecrease,
  onGiveIncrease,
  onReceiveDecrease,
  onReceiveIncrease,
  progressBars,
}) => {
  return (
    <Box>
      <Typography variant="h6" className="section-title">
        Объемы
      </Typography>
      <Stack direction="row" alignItems="baseline" spacing={2} className="amounts-section-labels">
        <Typography variant="caption" color="text.secondary" className="flex-1">
          Отдаете (лот 1000)
        </Typography>
        <Typography variant="caption" color="text.secondary" className="flex-1">
          Получаете (лот 1000)
        </Typography>
      </Stack>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} className="amounts-section-cards">
        <AmountCard
          title={giveCurrency}
          currency=""
          amount={giveAmount}
          selected={giveSelected}
          onDecrease={onGiveDecrease}
          onIncrease={onGiveIncrease}
        />
        <AmountCard
          title={receiveCurrency}
          currency=""
          amount={receiveAmount}
          onDecrease={onReceiveDecrease}
          onIncrease={onReceiveIncrease}
        />
      </Stack>
      <Stack spacing={0.5}>
        <ProgressRow bars={progressBars} />
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="caption">min</Typography>
          <Typography variant="caption">50%</Typography>
          <Typography variant="caption">75%</Typography>
          <Typography variant="caption">max</Typography>
        </Stack>
      </Stack>
    </Box>
  );
};

