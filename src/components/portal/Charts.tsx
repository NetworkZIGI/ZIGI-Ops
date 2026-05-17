"use client";

import { useEffect, useState } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Area,
  AreaChart,
  Bar,
  BarChart,
} from "recharts";
import type { MetricPoint } from "@/types/network";

export function TrafficLatencyChart({ data }: { data: MetricPoint[] }) {
  const mounted = useMounted();
  if (!mounted) return <ChartPlaceholder />;

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="time" tick={{ fill: "var(--muted-foreground)" }} />
          <YAxis yAxisId="left" tick={{ fill: "var(--muted-foreground)" }} />
          <YAxis yAxisId="right" orientation="right" tick={{ fill: "var(--muted-foreground)" }} />
          <Tooltip />
          <Legend />
          <Line yAxisId="left" dataKey="traffic" stroke="#2563eb" strokeWidth={2} dot={false} name="Traffic(%)" />
          <Line yAxisId="right" dataKey="latency" stroke="#d97706" strokeWidth={2} dot={false} name="Latency(ms)" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function UtilizationAreaChart({ data }: { data: MetricPoint[] }) {
  const mounted = useMounted();
  if (!mounted) return <ChartPlaceholder />;

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="time" tick={{ fill: "var(--muted-foreground)" }} />
          <YAxis tick={{ fill: "var(--muted-foreground)" }} />
          <Tooltip />
          <Area type="monotone" dataKey="utilization" stroke="#16a34a" fill="#16a34a33" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CapacityChart({
  data,
}: {
  data: Array<{ month: string; current: number; forecast: number }>;
}) {
  const mounted = useMounted();
  if (!mounted) return <ChartPlaceholder />;

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="month" tick={{ fill: "var(--muted-foreground)" }} />
          <YAxis tick={{ fill: "var(--muted-foreground)" }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="current" fill="#2563eb" name="Current" />
          <Bar dataKey="forecast" fill="#f59e0b" name="Forecast" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

function ChartPlaceholder() {
  return <div className="h-64 w-full animate-pulse rounded-xl bg-[var(--muted)]" />;
}
