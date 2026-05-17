import type { MetricPoint } from "@/types/network";

export const metricSeries: MetricPoint[] = [
  { time: "09:00", traffic: 42, latency: 12, packetLoss: 0.2, utilization: 48 },
  { time: "10:00", traffic: 48, latency: 14, packetLoss: 0.3, utilization: 52 },
  { time: "11:00", traffic: 59, latency: 16, packetLoss: 0.4, utilization: 59 },
  { time: "12:00", traffic: 71, latency: 19, packetLoss: 0.8, utilization: 68 },
  { time: "13:00", traffic: 76, latency: 22, packetLoss: 1.1, utilization: 74 },
  { time: "14:00", traffic: 84, latency: 26, packetLoss: 1.8, utilization: 81 },
  { time: "15:00", traffic: 91, latency: 32, packetLoss: 2.6, utilization: 89 },
  { time: "16:00", traffic: 87, latency: 29, packetLoss: 2.1, utilization: 85 },
  { time: "17:00", traffic: 78, latency: 23, packetLoss: 1.2, utilization: 76 },
];

export const capacityForecast = [
  { month: "May", current: 68, forecast: 70 },
  { month: "Jun", current: 72, forecast: 76 },
  { month: "Jul", current: 75, forecast: 83 },
  { month: "Aug", current: 79, forecast: 91 },
  { month: "Sep", current: 82, forecast: 98 },
  { month: "Oct", current: 84, forecast: 104 },
];

export function jitterMetrics(series: MetricPoint[]) {
  return series.map((point) => ({
    ...point,
    traffic: clamp(point.traffic + randomDelta(5), 20, 100),
    latency: clamp(point.latency + randomDelta(3), 8, 80),
    packetLoss: Number(clamp(point.packetLoss + randomDelta(0.3), 0, 10).toFixed(1)),
    utilization: clamp(point.utilization + randomDelta(4), 15, 100),
  }));
}

function randomDelta(range: number) {
  return Math.round((Math.random() * range * 2 - range) * 10) / 10;
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}
