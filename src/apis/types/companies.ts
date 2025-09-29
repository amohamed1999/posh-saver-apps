export interface MembershipItem {
  id?: number | string;
  membership?: string;
  number_of_subscribers_limit?: number | string;
}

export interface Company {
  id?: number;
  company_memberships: MembershipItem[];
  name: string;
  code: string;
  logo?: string | Blob;
  company_login_email: string;
  number_of_subscribers_limit?: number;
  notes?: string;
  status?: boolean;
  created_on?: string;
  modified_on?: string;
}

export interface GetCompaniesParams {
  page_size: number | string;
  status?: string;
  membership?: string;
  search?: string;
  page?: number | string;
}
