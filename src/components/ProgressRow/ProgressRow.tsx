import React from "react";
import { Stack, LinearProgress } from "@mui/material";
import { ProgressBarData } from "../../model/types";
import { colors } from "../../styles/variables";

interface ProgressRowProps {
  bars?: ProgressBarData[];
}

export const ProgressRow: React.FC<ProgressRowProps> = ({
  bars = [
    { value: 22, color: colors.progress.barDark1 },
    { value: 50, color: colors.progress.barDark2 },
    { value: 14, color: colors.background.default },
    { value: 0, color: colors.background.default },
  ],
}) => {
  return (
    <Stack direction="row" spacing={1}>
      {bars.map((bar, index) => (
        <LinearProgress
          key={index}
          variant="determinate"
          value={bar.value}
          sx={{
            "& .MuiLinearProgress-bar": { backgroundColor: bar.color },
          }}
        />
      ))}
    </Stack>
  );
};
