import { AccommodationQuotation } from "./accommodationQuotation";
import { User } from "./auth";
import { Country } from "./countries";
import { Customer } from "./customers";
import { FlightQuotation } from "./flightQuotation";
import { GeneralTypeOfQuotations } from "./generalTypeOfQuotaions";

export type QuotationStatus =
  | "pending"
  | "approved"
  | "confirmed"
  | "cancelled";

export type PaymentMethod =
  | "cash"
  | "client_wallet"
  | "online_payment"
  | "other";

export interface GeneralQuotation {
  quotation_id: string;
  created_on: string;
  currency: string;
  agent: number;
  customer: number;
  country: number;
  is_confirmed?: boolean;
  is_visible_in_website?: boolean;
  cancellation_request_status?: "approved" | "rejected" | "pending" | null;
  is_cancelled_by_agent?: boolean;
  payment_gateway: "stripe" | "paytabs" | "kashier";
}

export interface GeneralQuotationGetReq
  extends Omit<GeneralQuotation, "agent" | "customer" | "country"> {
  id: number;
  agent: User;
  customer: Omit<
    Customer,
    "cards" | "wallet_total_active" | "wallet_total_inactive"
  >;
  country: Country;
  membership_name: string;
  accomodation_quotations: AccommodationQuotation[];
  flight_quotations: FlightQuotation[];
  quotations: GeneralTypeOfQuotations[];
  cancellation_request_status?: "approved" | "rejected" | "pending";
  is_refund_triggered?: boolean;
  status?: QuotationStatus;
  payment_link?: null | string;
  is_paid?: boolean;
  payment_method?: PaymentMethod;
  is_confirmed?: boolean;
  total?: number;
  payment_attachments?: {
    id: number;
    file: string;
    quotation: number;
  }[];
  refund_attachments?: {
    id: number;
    file: string;
    quotation: number;
  }[];
  is_approved?: boolean;
  refund_proof_for_client?: string;
  payment_or_confirmation_has_deducted_from_wallet?: boolean;
}

export interface GetGeneralQuotationParams {
  page_size: number | string;
  search?: string;
  page?: number | string;
  country_id?: string;
  quotation_id?: string;
  agent_id?: string;
  customer_id?: string;
  has_accommodation_quotations?: boolean;
  has_flight_quotations?: boolean;
  has_general_quotations?: boolean;
  cancellation_request_status?: string | string[];
  is_confirmed?: boolean | null;
  is_paid?: boolean;
  is_approved?: boolean;
  status?: QuotationStatus;
  is_cancelled_by_agent?: boolean;
  is_visible_in_website?: boolean;
}
