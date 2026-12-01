export type LinkItem = {
  id: string;
  title: string;
  url: string;
  description?: string;
};

export type Profile = {
  name: string;
  bio: string;
  image: string;
};

// 보여 주기용 더미 프로필입니다. 여기 값을 수정하면 페이지에 반영됩니다.
export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  image: "/profile.svg",
};

// 보여 주기용 더미 링크입니다. 실제 주소로 바꿔 주세요.
export const links: LinkItem[] = [
  {
    id: "github",
    title: "GitHub",
    url: "https://github.com/your-id",
    description: "코드 저장소",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/your-id",
    description: "경력 · 이력",
  },
  {
    id: "blog",
    title: "Blog",
    url: "https://your-blog.example.com",
    description: "개발 일지",
  },
];
