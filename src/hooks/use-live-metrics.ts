"use client";

import { useEffect, useState } from "react";
import { jitterMetrics, metricSeries } from "@/mocks/metrics";

export function useLiveMetrics() {
  const [series, setSeries] = useState(metricSeries);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSeries((current) => jitterMetrics(current));
    }, 2500);

    return () => window.clearInterval(interval);
  }, []);

  return series;
}
