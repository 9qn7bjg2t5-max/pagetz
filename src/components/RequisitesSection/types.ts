import { RequisiteType } from "../../model/types";

export interface RequisitesSectionProps {
  requisiteType: RequisiteType;
  onRequisiteTypeChange: (type: RequisiteType) => void;
  saveRequisites: boolean;
  onSaveRequisitesChange: (save: boolean) => void;
  cardNumber?: string;
  ownerName?: string;
  address?: string;
  onCardNumberChange?: (value: string) => void;
  onOwnerNameChange?: (value: string) => void;
  onAddressChange?: (value: string) => void;
}
