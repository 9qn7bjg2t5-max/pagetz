export type WithdrawalMethod = "banks" | "cash" | "courier";

export type RequisiteType = "card" | "contract";

export interface BankCardProps {
  bankName: string;
  exchangeRate: string;
  icon?: React.ReactNode;
  onClick?: () => void;
}

export interface ProgressBarData {
  value: number;
  color: string;
}
