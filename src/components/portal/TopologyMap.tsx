"use client";

import { useMemo } from "react";
import { Background, Controls, MiniMap, ReactFlow, type Edge, type Node } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { topologyEdges, topologyNodes } from "@/mocks/topology";

export function TopologyMap({ compact = false }: { compact?: boolean }) {
  const nodes = useMemo<Node[]>(
    () =>
      topologyNodes.map((node) => ({
        id: node.id,
        position: { x: node.x, y: node.y },
        data: { label: `${node.label} (${node.status})` },
        style: {
          borderRadius: 10,
          border:
            node.status === "down"
              ? "1px solid #dc2626"
              : node.status === "degraded"
                ? "1px solid #d97706"
                : "1px solid #16a34a",
          background: "var(--card)",
          color: "var(--foreground)",
          padding: 6,
          fontSize: 11,
        },
      })),
    [],
  );

  const edges = useMemo<Edge[]>(
    () =>
      topologyEdges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        label: `${edge.utilization}%`,
        style: {
          stroke: edge.utilization > 85 ? "#dc2626" : edge.utilization > 70 ? "#d97706" : "#16a34a",
          strokeWidth: 2,
        },
      })),
    [],
  );

  return (
    <div className={compact ? "h-72" : "h-[560px]"} role="region" aria-label="Network topology">
      <ReactFlow fitView nodes={nodes} edges={edges}>
        <MiniMap />
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
}
