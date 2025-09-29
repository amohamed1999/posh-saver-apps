export interface WalletItem {
  id: number;
  currency: string;
  amount: string;
  amount_type: "refund" | "travel_pound" | "credit_amount" | "kudos" | "";
  amount_used_before_confirmation?: string;
  date?: string;
  is_active: boolean;
  customer: number;
  created_on?: string;
  modified_on?: string;
  amount_used?: string;
  accomodation?: null | number;
  flight?: null | number;
  is_confirmed?: boolean;
  is_generated_from_quotation_discount_credit?: boolean;
  quotation?: null | number;
}

export interface GetWalletsParams {
  page_size: number | string;
  page?: number | string;
  customer_id?: number;
  is_active?: boolean;
}
