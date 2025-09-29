import { Parameter } from "./generalTypeOfQuotaions";

export interface Route {
  id?: number;
  flight_quotation?: number;
  airline: string;
  airline_code: string;
  flight_number: string;
  departure_airport: string;
  departure_airport_code: string;
  departure_terminal: string;
  departure_datetime: string;
  duration: string;
  arrival_country_name?: string;
  departure_country_name?: string;
  arrival_airport: string;
  arrival_airport_code: string;
  arrival_terminal: string;
  arrival_datetime: string;
  is_transit: boolean;
  transit_duration_days: number;
  transit_duration_hours: number;
  transit_duration_minutes: number;
  cabin: string;
  baggage_allowance: string;
  cancelation_before: boolean;
  cancelation_before_datetime: string;
  departure_city: number;
  departure_city_name?: string;
  departure_city_name_new?: string;
  arrival_city: number;
  arrival_city_name?: string;
  arrival_city_name_new?: string;
}

export interface Passenger {
  id?: number;
  flight_quotation?: number;
  client_name: string;
  price: string;
  discount: string;
  discount_credit: number;
  is_child: boolean;
  age: string;
  no_of_adults?: number;
  no_of_children?: number;
  no_of_teens?: number;
  no_of_infants?: number;
  taxes_fee?: number;
  apply_discount_on_taxes_and_basic_price?: boolean;
}

export interface FlightQuotation {
  id?: number;
  quotation_type: "flight";
  parameters: Parameter[];
  routes: Route[];
  passengers: Passenger[];
  supplier_currency: string;
  supplier_price: string;
  payment_date_for_supplier: string;
  total: string;
  general_quotation: number;
  supplier: number;
  supplier_name?: string;
  wallets: number[];
  payment_gateway: "stripe" | "paytabs" | "kashier";
  payment_link?: null | string;
  no_of_payment_links_generated?: number;
  total_price_before_discount: string;
  discount_credit_total_amount: string;
  total_discount_amount: string;
  amount_deducted_from_wallet: string;
  confirmation_number?: string;
}
