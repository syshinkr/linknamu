import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 따뜻한 그림자로 살짝 떠 있는 듯한 입체감 */}
      <div className="rounded-full bg-gradient-to-b from-white to-white/40 p-1.5 shadow-[0_18px_40px_-14px_rgba(176,96,48,0.45)] dark:from-white/20 dark:to-white/5 dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.7)]">
        <Image
          src={profile.image}
          alt={`${profile.name} 프로필 사진`}
          width={144}
          height={144}
          priority
          unoptimized
          className="h-28 w-28 rounded-full object-cover sm:h-32 sm:w-32"
        />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight sm:text-[1.7rem]">
        {profile.name}
      </h1>
      <p className="mt-2.5 max-w-xs text-[15px] leading-relaxed text-stone-600 dark:text-stone-400">
        {profile.bio}
      </p>
    </header>
  );
}
