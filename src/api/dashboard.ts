/**
 * Dashboard API service layer.
 * Currently backed by mock data.
 * To connect to a real backend, replace each function body with
 * an actual fetch/axios call to the corresponding endpoint.
 */

import { mockStats, type DashboardStats } from '../mock/stats'
import {
  mockDailyTrend,
  mockDailyTrendRanges,
  mockAccuracyTrend,
  mockLatencyDistribution,
  mockStageBreakdown,
  type DailyTrend,
  type AccuracyTrend,
  type LatencyBucket,
  type StageBreakdown,
} from '../mock/charts'
import { mockInitialLogs, type LogEntry } from '../mock/logs'

// --- Core stats ---
// Backend endpoint: GET /api/v1/dashboard/stats
export const getDashboardStats = async (): Promise<DashboardStats> => {
  return mockStats
}

// --- Daily trend ---
// Backend endpoint: GET /api/v1/dashboard/daily-trend?range=30D
export const getDailyTrend = async (range: '7D' | '30D' = '30D'): Promise<DailyTrend[]> => {
  return mockDailyTrendRanges[range] ?? mockDailyTrend
}

// --- Accuracy trend ---
// Backend endpoint: GET /api/v1/dashboard/accuracy-trend
export const getAccuracyTrend = async (): Promise<AccuracyTrend[]> => {
  return mockAccuracyTrend
}

// --- Latency distribution ---
// Backend endpoint: GET /api/v1/dashboard/latency-distribution
export const getLatencyDistribution = async (): Promise<LatencyBucket[]> => {
  return mockLatencyDistribution
}

// --- Stage breakdown ---
// Backend endpoint: GET /api/v1/dashboard/stage-breakdown
export const getStageBreakdown = async (): Promise<StageBreakdown[]> => {
  return mockStageBreakdown
}

// --- Recent logs (initial load) ---
// Backend endpoint: GET /api/v1/dashboard/logs?limit=20
// For real-time, replace with SSE: EventSource('/api/v1/dashboard/logs/stream')
export const getRecentLogs = async (): Promise<LogEntry[]> => {
  return mockInitialLogs
}
