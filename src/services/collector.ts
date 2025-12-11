// src/services/collector.ts
import { apiClient } from "./api";

export const collectorService = {
  createCollector(data: any) {
    return apiClient.post("collectors", data);
  },
  getCollectors() {
    return apiClient.get("collectors");
  },
  getCollector(id: string) {
    return apiClient.get(`collectors/${id}`);
  },
  updateCollector(id: string, data: any) {
    return apiClient.put(`collectors/${id}`, data);
  },
  deleteCollector(id: string) {
    return apiClient.delete(`collectors/${id}`);
  },
};
