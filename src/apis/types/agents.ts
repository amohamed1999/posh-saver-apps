export interface GetAgentsParams {
  page_size: number | string;
  search?: string;
  page?: number | string;
  role?: string;
}

export interface Agent {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  role: string;
  is_active: boolean;
  created_on?: string;
  modified_on?: string;
}
