import { CompanyMembership, Membership } from "./memberships";
import { WalletItem } from "./wallet";

export interface Card {
  id: number;
  card_number: string;
  currency: string;
  price_after_discount: number | null;
  expiry_date: string;
  membership: Membership;
  company_membership: CompanyMembership;
}

export interface CardPostRequest
  extends Omit<
    Card,
    "membership" | "id" | "created_on" | "modified_on" | "company_membership"
  > {
  membership: number;
  company_membership: number;
}

export interface WalletCurrencies {
  aed: number;
  egp: number;
  gbp: number;
  usd: number;
  [key: string]: number; // for fixing TSLint error
}

export interface WalletTypes {
  credit_amount: number;
  refund: number;
  travel_pound: number;
  [key: string]: number; // for fixing TSLint error
}

export default interface WalletHistoryTypes {
  amount: number;
  child_quotation_id: number;
  curency: string;
  date: null | string;
  amount_type: number;
  general_quotation_id: string;
  general_quotation_numeric_id: number;
  is_active: boolean;
  service: string;
  amount_remaining: number;
  amount_used: number;
  amount_type_name: string;
}

export interface Customer {
  id: number;
  cards: Card[];
  created_on: string;
  modified_on: string;
  first_name: string;
  last_name: string;
  email: string;
  mobile: string;
  mobile_code: string;
  mobile_code_char: string;
  status: boolean;
  company: number;
  country: number;
  wallet_total_active: number;
  wallet_total_inactive: number;
  notes?: string;
  wallet_transactions?: WalletItem[];
  country_name?: string;
  residential_country?: number;
  residential_country_name?: string;
  title?: string;
  payment_link?: string;
  invitation_code?: string;
  wallet_currencies_active?: WalletCurrencies;
  wallet_currencies_inactive?: WalletCurrencies;
  wallet_types_active?: WalletTypes;
  wallet_types_inactive?: WalletTypes;
  wallet_history?: WalletHistoryTypes[];
}
export interface CustomerPostRerquest
  extends Omit<
    Customer,
    | "id"
    | "cards"
    | "created_on"
    | "modified_on"
    | "wallet_total_active"
    | "wallet_total_inactive"
  > {
  cards: CardPostRequest[];
}
export interface CustomerRegisterPostRerquest
  extends Omit<
    Customer,
    | "id"
    | "cards"
    | "created_on"
    | "modified_on"
    | "status"
    | "company"
    | "wallet_total_active"
    | "wallet_total_inactive"
    | "notes"
    | "wallet_transactions"
    | "country_name"
    | "residential_country_name"
  > {
  voucher_code?: string;
  currency?: string;
  membership_id?: string;
  registration_invitation_code?: string;
}

export interface GetCustomersParams {
  page_size: number | string;
  customer?: string;
  search?: string;
  page?: number | string;
}
