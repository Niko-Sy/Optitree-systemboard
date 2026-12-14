export const mockStats = {
  totalCases: 1247,
  avgLatency: 18.3,
  todayCalls: 43,
  passRate: 91.2,
  systemStatus: 'running' as const,
  uptimeDays: 127,
  lastUpdated: new Date().toISOString(),
  systemHealth: {
    cpu: 34,
    memory: 61,
    apiAvailability: 99.8,
  },
  sparklines: {
    totalCases: [8, 11, 14, 10, 17, 19, 22, 18, 21, 25, 23, 19, 22, 27, 30, 26, 29, 32, 28, 31, 35, 33, 38, 36, 40, 37, 42, 39, 43, 43],
    avgLatency:  [22.1, 21.5, 20.8, 19.6, 20.2, 19.8, 18.9, 19.1, 18.5, 18.7, 17.9, 18.2, 18.0, 18.5, 18.3, 18.1, 18.6, 17.8, 18.4, 18.3, 18.0, 17.5, 18.1, 18.3, 18.2, 18.4, 17.9, 18.1, 18.5, 18.3],
    todayCalls:  [12, 18, 22, 19, 31, 27, 35, 28, 33, 38, 41, 36, 42, 39, 44, 40, 46, 43, 47, 44, 48, 45, 42, 44, 46, 43, 45, 47, 44, 43],
    passRate:    [84.1, 85.3, 86.0, 87.2, 87.8, 88.5, 88.1, 89.0, 89.4, 90.1, 89.7, 90.3, 90.8, 91.0, 90.6, 91.2, 91.5, 91.0, 91.3, 91.8, 91.4, 91.0, 91.3, 91.7, 91.2, 91.5, 91.8, 91.3, 91.6, 91.2],
  },
}

export type DashboardStats = typeof mockStats
