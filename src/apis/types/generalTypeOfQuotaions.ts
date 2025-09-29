export interface Parameter {
  name: string;
  value: string;
  order: string;
}

export interface GeneralTypeOfQuotations {
  quotation_type_name: string;
  id?: number;
  quotation_type: "general";
  parameters: Parameter[];
  supplier_currency: string;
  supplier_price: string;
  payment_date_for_supplier: string;
  supplier_attachments: {
    id: number;
    file: string;
    quotation: number;
  }[];
  total: string;
  general_quotation: number;
  supplier: number;
  supplier_name?: string;
  wallets: number[];
  payment_link?: null | string;
  no_of_payment_links_generated?: number;
  price: string;
  discount: string;
  discount_credit: string;
  taxes_fee: string;
  apply_discount_on_taxes_and_basic_price: true;
  wallet_activation_date: string;
  total_price_before_discount: string;
  total_discount_amount: string;
  amount_deducted_from_wallet: string;
  cancelation_before: boolean;
  cancelation_before_date: string;
  general_subquotation_uuid?: string;
  attachments: {
    id: number;
    image: string;
    quotation: number;
  }[];
}
