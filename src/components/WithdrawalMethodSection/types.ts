import { WithdrawalMethod, BankCardProps } from "../../model/types";

export interface WithdrawalMethodSectionProps {
  method: WithdrawalMethod;
  onMethodChange: (method: WithdrawalMethod) => void;
  selectedBank?: BankCardProps;
  onBankClick?: () => void;
}
