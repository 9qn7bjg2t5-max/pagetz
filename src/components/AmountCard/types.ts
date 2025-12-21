export interface AmountCardProps {
  title: string;
  currency: string;
  amount: string;
  selected?: boolean;
  onDecrease?: () => void;
  onIncrease?: () => void;
}
