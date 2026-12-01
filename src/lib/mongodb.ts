import { MongoClient, type Collection } from "mongodb";

type ClickDoc = { linkId: string; count: number };

declare global {
  // 개발 모드에서 HMR로 모듈이 다시 로드돼도 연결을 하나만 유지하도록 전역에 캐시
  // eslint-disable-next-line no-var
  var _clicksCollectionPromise: Promise<Collection<ClickDoc>> | undefined;
}

async function connect(uri: string): Promise<Collection<ClickDoc>> {
  // 연결이 안 될 때 기본 30초를 기다리지 않고 빨리 실패하도록 설정
  const client = await new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  }).connect();
  const collection = client
    .db(process.env.MONGODB_DB || "linknamu")
    .collection<ClickDoc>("clicks");
  // 동시에 첫 클릭이 들어와도 같은 링크 문서가 두 개 생기지 않도록 고유 인덱스 보장
  await collection.createIndex({ linkId: 1 }, { unique: true });
  return collection;
}

/** MONGODB_URI가 없으면 null을 돌려주고, 이 경우 클릭 수는 저장되지 않습니다. */
export function getClicksCollection(): Promise<Collection<ClickDoc>> | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!global._clicksCollectionPromise) {
    global._clicksCollectionPromise = connect(uri).catch((error) => {
      // 실패한 연결을 캐시에 남겨 두면 이후 요청이 전부 실패하므로 비워서 다음 요청에 재시도
      global._clicksCollectionPromise = undefined;
      throw error;
    });
  }
  return global._clicksCollectionPromise;
}
