import { Customer } from "@/apis/types/customers";
import { PaginatedResponse } from "@/apis/types/general";

export interface WalletBalanceProps {
  userData?: PaginatedResponse<Customer>;
  currency: string;
  isWallet?: boolean;
}
