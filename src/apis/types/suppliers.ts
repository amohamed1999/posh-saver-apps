export interface GetSuppliersParams {
  page_size: number | string;
  search?: string;
  service?: string;
  page?: number | string;
  role?: string;
  status?: boolean;
}

export interface Supplier {
  id: number;
  name: string;
  service: string;
  currency: string;
  status: boolean;
  credit: number;
}
