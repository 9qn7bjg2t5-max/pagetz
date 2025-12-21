import { ProgressBarData } from "../../model/types";

export interface AmountsSectionProps {
  giveAmount: string;
  receiveAmount: string;
  giveCurrency: string;
  receiveCurrency: string;
  giveSelected?: boolean;
  onGiveDecrease?: () => void;
  onGiveIncrease?: () => void;
  onReceiveDecrease?: () => void;
  onReceiveIncrease?: () => void;
  progressBars?: ProgressBarData[];
}
