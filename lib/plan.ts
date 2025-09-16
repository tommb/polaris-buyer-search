export interface PlanDefinition {
  id: PlanId;
  name: string;
  pricePerMonth: number;
  description: string;
  features: string[];
}

export type PlanId = "basic" | "standard" | "pro";

export const PLAN_COOKIE_NAME = "plan";

export const AVAILABLE_PLANS: PlanDefinition[] = [
  {
    id: "basic",
    name: "Basic",
    pricePerMonth: 0,
    description: "Get started and preview enquiries",
    features: ["View enquiries", "Limited profile visibility"],
  },
  {
    id: "standard",
    name: "Standard",
    pricePerMonth: 19,
    description: "Reply to clients and grow your leads",
    features: ["Reply to enquiries", "Priority listing", "Basic analytics"],
  },
  {
    id: "pro",
    name: "Pro",
    pricePerMonth: 39,
    description: "Unlock advanced insights and premium placement",
    features: [
      "Unlimited replies",
      "Top placement",
      "Advanced analytics",
      "Priority support",
    ],
  },
];

export function isValidPlanId(value: string | null | undefined): value is PlanId {
  return value === "basic" || value === "standard" || value === "pro";
}

export function getPlanDefinitionById(planId: PlanId): PlanDefinition {
  const found = AVAILABLE_PLANS.find((p) => p.id === planId);
  if (!found) {
    throw new Error("Unknown plan id");
  }
  return found;
}


