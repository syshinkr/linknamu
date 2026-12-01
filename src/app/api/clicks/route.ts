import { NextResponse } from "next/server";
import { getClicksCollection } from "@/lib/mongodb";
import { links } from "@/data/profile";

export const dynamic = "force-dynamic";

const validIds = links.map((link) => link.id);
const validIdSet = new Set(validIds);

// 모든 링크의 클릭 수를 한 번에 조회. 기록이 없는 링크는 0으로 채워서 돌려줍니다.
export async function GET() {
  const counts: Record<string, number> = Object.fromEntries(
    validIds.map((id) => [id, 0]),
  );

  try {
    const collection = await getClicksCollection();
    if (collection) {
      const docs = await collection
        .find({ linkId: { $in: validIds } }, { projection: { _id: 0 } })
        .toArray();
      for (const doc of docs) counts[doc.linkId] = doc.count;
    }
    return NextResponse.json({ counts });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return NextResponse.json({ error: "조회 실패" }, { status: 500 });
  }
}

// 특정 링크의 클릭 수를 1 늘리고, 늘어난 값을 돌려줍니다.
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const linkId = body?.linkId;
    if (typeof linkId !== "string" || !validIdSet.has(linkId)) {
      return NextResponse.json({ error: "잘못된 링크" }, { status: 400 });
    }

    const collection = await getClicksCollection();
    if (!collection) {
      return NextResponse.json({ error: "DB 미설정" }, { status: 503 });
    }

    const doc = await collection.findOneAndUpdate(
      { linkId },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after", projection: { _id: 0 } },
    );

    return NextResponse.json({ linkId, count: doc?.count ?? 1 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return NextResponse.json({ error: "저장 실패" }, { status: 500 });
  }
}
