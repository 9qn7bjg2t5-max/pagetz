import { RequisiteType } from "../../model/types";

export interface RequisiteTypeSelectorProps {
  value: RequisiteType;
  onChange: (value: RequisiteType) => void;
}
