import { WithdrawalMethod } from "../../model/types";

export interface WithdrawalMethodSelectorProps {
  value: WithdrawalMethod;
  onChange: (value: WithdrawalMethod) => void;
}
