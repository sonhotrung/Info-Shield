export type NewsCategory = "scam" | "ai" | "verified";

export interface NewsItem {
  id: string;
  category: NewsCategory;
  badgeText: string;
  readTime: string;
  dateLabel: string;
  title: string;
  summary: string;
  statusLabel: string;
  detail: string;
}

export interface ActivityRegistrationPayload {
  fullName: string;
  phone: string;
  email: string;
  organization?: string;
  activity: string;
  note?: string;
}

export interface FakeNewsReportPayload {
  fullName: string;
  email: string;
  sourceLink: string;
  category: string;
  detail: string;
}
