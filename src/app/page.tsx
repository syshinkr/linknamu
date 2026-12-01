import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

// 와이어프레임 구성: 원형 프로필 사진 → 이름 → 한 줄 소개 → 세로 링크 카드 목록
export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-sm flex-col items-center px-6 py-14 sm:max-w-md sm:py-20">
      <div className="fixed right-4 top-4">
        <ThemeToggle />
      </div>

      {/* 상단: 원형 프로필 사진, 이름, 한 줄 소개 */}
      <ProfileHeader profile={profile} />

      {/* 하단: 링크 카드 목록 (세로 배치) */}
      <section className="mt-10 w-full" aria-label="링크 목록">
        <LinkList links={links} />
      </section>
    </main>
  );
}
