import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  count?: number;
  onClick: () => void;
};

export default function LinkCard({ link, count, onClick }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="group flex w-full items-center justify-between gap-4 rounded-3xl border border-white/70 bg-white/45 px-6 py-4 shadow-[0_8px_28px_-14px_rgba(150,80,40,0.28)] backdrop-blur-xl transition duration-300 ease-out hover:bg-white/65 hover:shadow-[0_12px_32px_-14px_rgba(150,80,40,0.36)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300/80 active:scale-[0.99] motion-safe:hover:-translate-y-px dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_8px_28px_-14px_rgba(0,0,0,0.6)] dark:hover:bg-white/10"
    >
      <div className="min-w-0">
        <p className="truncate text-[15px] font-semibold">{link.title}</p>
        {link.description && (
          <p className="mt-0.5 truncate text-[13px] text-stone-500 dark:text-stone-400">
            {link.description}
          </p>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-3">
        {count !== undefined && (
          <span
            className="rounded-full bg-white/60 px-2.5 py-1 text-xs tabular-nums text-stone-500 dark:bg-white/10 dark:text-stone-300"
            aria-label={`클릭 ${count}회`}
          >
            {count.toLocaleString()} 클릭
          </span>
        )}
        {/* 외부 링크 화살표: 호버 시 살짝만 움직임 */}
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-[18px] w-[18px] text-stone-400 transition duration-300 ease-out group-hover:text-stone-600 motion-safe:group-hover:-translate-y-px motion-safe:group-hover:translate-x-px dark:text-stone-500 dark:group-hover:text-stone-300"
        >
          <path d="M6 14 14 6M7.5 6H14v6.5" />
        </svg>
      </div>
    </a>
  );
}
