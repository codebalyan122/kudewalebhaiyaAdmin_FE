// src/services/plan.ts
import { apiClient } from "./api";

export interface CreatePlanPayload {
  name: string;
  frequency: "daily" | "weekly" | "monthly";
  price: number;
  description: string;
  features: string[];
  pickupsPerMonth: number;
  isActive: boolean;
}

export const planService = {
  async createPlan(payload: CreatePlanPayload) {
    // Assuming your route is POST /api/plans
    return apiClient.post("plans", payload);
  },

  async getPlans() {
    return apiClient.get("plans");
  },
};
