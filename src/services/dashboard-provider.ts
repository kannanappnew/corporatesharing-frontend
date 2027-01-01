import { dashboardSnapshot } from "../demo/fixtures";
import type { DashboardSnapshot } from "../demo/types";

/** UI contract: replace this demo adapter with an API adapter after prototype acceptance. */
export interface DashboardProvider {
  getSnapshot(): Promise<DashboardSnapshot>;
}

class DemoDashboardProvider implements DashboardProvider {
  async getSnapshot(): Promise<DashboardSnapshot> {
    return structuredClone(dashboardSnapshot);
  }
}

export const dashboardProvider: DashboardProvider = new DemoDashboardProvider();