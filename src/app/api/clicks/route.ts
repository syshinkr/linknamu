import { NextResponse } from "next/server";
import { getClicksCollection } from "@/lib/mongodb";
import { links } from "@/data/profile";

export const dynamic = "force-dynamic";

const validIds = new Set(links.map((link) => link.id));

// 전체 링크의 클릭 수 조회
export async function GET() {
  try {
    const collection = await getClicksCollection();
    if (!collection) {
      return NextResponse.json({ counts: {}, enabled: false });
    }

    const docs = await collection.find({}).toArray();
    const counts: Record<string, number> = {};
    for (const doc of docs) counts[doc.linkId] = doc.count;

    return NextResponse.json({ counts, enabled: true });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return NextResponse.json({ error: "조회 실패" }, { status: 500 });
  }
}

// 특정 링크의 클릭 수 +1
export async function POST(request: Request) {
  try {
    const { linkId } = await request.json();
    if (typeof linkId !== "string" || !validIds.has(linkId)) {
      return NextResponse.json({ error: "잘못된 링크" }, { status: 400 });
    }

    const collection = await getClicksCollection();
    if (!collection) {
      return NextResponse.json({ enabled: false });
    }

    const result = await collection.findOneAndUpdate(
      { linkId },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );

    return NextResponse.json({ linkId, count: result?.count ?? 1 });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return NextResponse.json({ error: "저장 실패" }, { status: 500 });
  }
}
