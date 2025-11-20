export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

export interface BrandAuditRequest {
  brandName: string;
  industry: string;
  targetAudience: string;
  mainChallenge: string;
}

export interface NavItem {
  label: string;
  href: string;
}