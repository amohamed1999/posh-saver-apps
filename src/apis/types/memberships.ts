export interface GeneralCondition {
  id?: number;
  name: string;
  order?: number;
  is_visible?: boolean;
  general_benefit?: number | null;
}

export interface GeneralBenefit {
  id?: number;
  name: string;
  order?: number;
  is_visible?: boolean;
  general_conditions?: GeneralCondition[];
}

export interface Condition {
  id?: number;
  general_condition?: number | null;
  general_condition_name?: string;
  condition?: string;
  discount: number;
  benefit?: number;
}

export interface Benefit {
  id?: number;
  general_benefit?: number;
  general_benefit_name?: string;
  benefit?: string;
  conditions: Condition[];
  is_active: boolean;
  membership: number;
}

export interface Membership {
  id: number;
  benefits: Benefit[];
  name: string;
  card_code: string;
  template_image: string;
  price: number;
  annual_fees: number;
  currency: string;
  status: boolean;
  notes: string;
  letters_type: "silver" | "gold";
  template_color: string;
  template_text_color_1: string;
  template_text_color_2: string;
  template_shadow_color: string;
  template_shadow_width: string;
}

export interface CompanyMembership {
  id: number;
  number_of_subscribers_limit: number;
  membership: number;
  company: number;
  membership_name: string;
  company_name: string;
}

export interface GetMembershipsParams {
  page_size: number | string;
  status?: string;
  search?: string;
  page?: number | string;
}
export interface GetCompanyMembershipsParams {
  page_size?: number | string;
  search?: string;
  page?: number | string;
  company_id?: number | string;
}
