import { Parameter } from "./generalTypeOfQuotaions";

export interface Room {
  id: number;
  accomodation: number;
  price: number;
  discount: number;
  type: string;
  adults: string;
  children: string;
  children_age: string;
  discount_credit: number;
  taxes_fee: string;
}

export interface AccommodationQuotation {
  id?: number;
  quotation_type: "accommodation";
  rooms?: Partial<Room>[];
  parameters: Parameter[];
  supplier_name?: string;
  city_name?: string;
  type:
    | "hotel"
    | "resort"
    | "apartment"
    | "aparthotel"
    | "serviced_apartment"
    | "";
  accommodation_service_id: number;
  name: string;
  rating: number;
  address: string;
  board_type: string;
  currency: string;
  city_tax: number;
  damage_deposit: number;
  tourism_fee: number;
  apply_discount_on_taxes_and_basic_price: boolean;
  check_in_date: string;
  check_out_date: string;
  cancelation_before: boolean;
  cancelation_before_date: string;
  supplier: number;
  supplier_currency: string;
  supplier_price: number;
  payment_date_for_supplier: string;
  country_name?: string;
  general_quotation: number;
  city: number | null;
  city_name_new: string;
  total?: string;
  payment_gateway: "stripe" | "paytabs" | "kashier";
  payment_link?: null | string;
  no_of_payment_links_generated?: number;
  total_price_before_discount?: string;
  discount_credit_total_amount: string;
  total_discount_amount: string;
  amount_deducted_from_wallet: string;
  hotel_rules?: string;
}
