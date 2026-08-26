export type Role = "member" | "trainer" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export type PublicClass = {
  id: string;
  name: string;
  description: string;
  schedule: string;
};

export type PricingPlan = {
  id: string;
  name: string;
  priceMonthly: number;
  features: string[];
};

export type SessionPayload = {
  user: User;
};
