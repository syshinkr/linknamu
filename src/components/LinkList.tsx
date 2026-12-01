"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    fetch("/api/clicks")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        setCounts(data.counts ?? {});
        setEnabled(Boolean(data.enabled));
      })
      .catch(() => {});
  }, []);

  const handleClick = (linkId: string) => {
    // 낙관적 업데이트 후 서버에 기록
    if (enabled) {
      setCounts((prev) => ({ ...prev, [linkId]: (prev[linkId] ?? 0) + 1 }));
    }
    const body = JSON.stringify({ linkId });
    // 새 탭으로 이동해도 요청이 유실되지 않도록 keepalive 사용
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  };

  return (
    <ul className="flex w-full flex-col gap-4 sm:gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={enabled ? (counts[link.id] ?? 0) : undefined}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
