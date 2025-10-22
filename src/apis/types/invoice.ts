import { Currencies } from "./currency";

export type InvoiceStatus = "pending" | "approved" | "rejected";


export interface GetInvoicesParams {
  currency?: keyof Currencies;
  page?: number;
  search?: string;
  status?: InvoiceStatus;
}

export interface InvoiceAttachment {
  id: number;
  attachment: string;
  invoice: number;
}

export interface Invoice {
  id: number;
  invoice_attachments: InvoiceAttachment[];
  customer_name: string;
  customer_mobile: string;
  customer_membership: string;
  amount: string;
  currency: string;
  status: InvoiceStatus;
  customer: number;
  created_at: string;
}


