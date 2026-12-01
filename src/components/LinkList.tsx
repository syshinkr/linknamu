"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 서버 값을 받기 전에는 모두 0회로 표시
  const [counts, setCounts] = useState<Counts>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옴
  useEffect(() => {
    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { counts?: Counts } | null) => {
        if (!data?.counts) return;
        const fetched = data.counts;
        // 응답이 오기 전에 이미 클릭했다면 그 +1이 덮이지 않도록 큰 값을 유지
        setCounts((prev) => {
          const next: Counts = { ...fetched };
          for (const id of Object.keys(prev)) {
            next[id] = Math.max(prev[id], fetched[id] ?? 0);
          }
          return next;
        });
      })
      .catch(() => {});
  }, []);

  const handleClick = (linkId: string) => {
    // 화면에는 바로 +1 반영
    setCounts((prev) => ({ ...prev, [linkId]: (prev[linkId] ?? 0) + 1 }));

    // 새 탭으로 이동해도 요청이 유실되지 않도록 keepalive 사용
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ linkId }),
      keepalive: true,
    })
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((data: { count?: number }) => {
        // 서버에 저장된 실제 값으로 맞춤 (다른 방문자의 클릭도 반영됨)
        if (typeof data.count === "number") {
          const count = data.count;
          setCounts((prev) => ({ ...prev, [linkId]: count }));
        }
      })
      .catch(() => {
        // 저장에 실패하면 화면에 올렸던 +1을 되돌림
        setCounts((prev) => ({
          ...prev,
          [linkId]: Math.max(0, (prev[linkId] ?? 1) - 1),
        }));
      });
  };

  return (
    <ul className="flex w-full flex-col gap-4 sm:gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
