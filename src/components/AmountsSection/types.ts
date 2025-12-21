import { ProgressBarData } from "../../model/types";

export interface AmountFieldConfig {
  id: string;
  label: string;
  currency: string;
  amount: string;
  selected?: boolean;
  onDecrease?: () => void;
  onIncrease?: () => void;
}

export interface ProgressConfig {
  bars?: ProgressBarData[];
  labels?: string[];
}

export interface AmountsSectionConfig {
  fields: AmountFieldConfig[];
  progress?: ProgressConfig;
}

export interface AmountsSectionProps {
  config: AmountsSectionConfig;
}
