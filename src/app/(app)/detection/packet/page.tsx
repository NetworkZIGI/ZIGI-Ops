"use client";

import { useMemo, useState } from "react";
import { SectionCard } from "@/components/portal/Primitives";
import { useDetectionFilesStore } from "@/stores/detection-files-store";

export default function DetectionPacketPage() {
  const files = useDetectionFilesStore((state) => state.files);
  const categories = useDetectionFilesStore((state) => state.categories);
  const pcapCategory = categories.find((item) => item.id === "pcap");
  const pcapFiles = useMemo(
    () => files.filter((item) => item.categoryId === "pcap"),
    [files],
  );

  const [selectedFileId, setSelectedFileId] = useState("");
  const [sourceIp, setSourceIp] = useState("");
  const [destinationIp, setDestinationIp] = useState("");
  const sourceIpInvalid = sourceIp.trim().length > 0 && !isValidIpAddress(sourceIp.trim());
  const destinationIpInvalid =
    destinationIp.trim().length > 0 && !isValidIpAddress(destinationIp.trim());

  const selectedFile = pcapFiles.find((item) => item.id === selectedFileId) ?? null;

  return (
    <div className="space-y-4">
      <SectionCard
        title="Packet 분석"
        description="분석 파일 관리에 업로드된 pcap 파일을 선택하고 분석 조건을 입력합니다."
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">분석 파일 선택</label>
            <select
              value={selectedFileId}
              onChange={(event) => setSelectedFileId(event.target.value)}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm"
            >
              <option value="">{pcapCategory ? "pcap 파일을 선택하세요" : "pcap 카테고리가 없습니다"}</option>
              {pcapFiles.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.file.name}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--muted)] p-3">
            {selectedFile ? (
              <div className="space-y-1">
                <p className="text-sm font-medium">{selectedFile.file.name}</p>
                <p className="text-xs text-[var(--muted-foreground)]">
                  {selectedFile.description || "description 없음"}
                </p>
              </div>
            ) : (
              <p className="text-xs text-[var(--muted-foreground)]">
                선택된 파일이 없습니다.
              </p>
            )}
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-1">
              <label className="text-sm font-medium">출발지 IP</label>
              <input
                value={sourceIp}
                onChange={(event) => setSourceIp(event.target.value)}
                placeholder="예: 10.0.0.1"
                className={`w-full rounded-lg border bg-[var(--card)] px-3 py-2 text-sm ${
                  sourceIpInvalid ? "border-red-500 focus-visible:outline-red-500" : "border-[var(--border)]"
                }`}
              />
              {sourceIpInvalid && (
                <p className="text-xs text-red-500">
                  잘못된 IP 주소 형식입니다. (IPv4 또는 IPv6)
                </p>
              )}
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">목적지 IP</label>
              <input
                value={destinationIp}
                onChange={(event) => setDestinationIp(event.target.value)}
                placeholder="예: 10.0.0.2"
                className={`w-full rounded-lg border bg-[var(--card)] px-3 py-2 text-sm ${
                  destinationIpInvalid
                    ? "border-red-500 focus-visible:outline-red-500"
                    : "border-[var(--border)]"
                }`}
              />
              {destinationIpInvalid && (
                <p className="text-xs text-red-500">
                  잘못된 IP 주소 형식입니다. (IPv4 또는 IPv6)
                </p>
              )}
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

function isValidIpAddress(value: string) {
  return isValidIpv4(value) || isValidIpv6(value);
}

function isValidIpv4(value: string) {
  const parts = value.split(".");
  if (parts.length !== 4) return false;
  return parts.every((part) => {
    if (!/^\d+$/.test(part)) return false;
    if (part.length > 1 && part.startsWith("0")) return false;
    const number = Number(part);
    return number >= 0 && number <= 255;
  });
}

function isValidIpv6(value: string) {
  const normalized = value.toLowerCase();
  if (!/^[0-9a-f:.]+$/.test(normalized)) return false;
  if ((normalized.match(/::/g) ?? []).length > 1) return false;
  const hasCompression = normalized.includes("::");

  let segments = normalized.split(":");
  if (hasCompression) {
    const [left, right] = normalized.split("::");
    const leftSegments = left ? left.split(":") : [];
    const rightSegments = right ? right.split(":") : [];
    segments = [...leftSegments, ...rightSegments];
    if (segments.length >= 8) return false;
  } else if (segments.length !== 8) {
    return false;
  }

  return segments.every((segment) => segment.length > 0 && segment.length <= 4 && /^[0-9a-f]{1,4}$/.test(segment));
}
