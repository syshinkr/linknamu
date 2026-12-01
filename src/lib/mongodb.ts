import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

declare global {
  // 개발 모드에서 HMR로 인해 연결이 여러 번 생기지 않도록 전역에 캐시
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

export function getMongoClient(): Promise<MongoClient> | null {
  if (!uri) return null;

  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      global._mongoClientPromise = new MongoClient(uri).connect();
    }
    return global._mongoClientPromise;
  }

  if (!clientPromise) {
    clientPromise = new MongoClient(uri).connect();
  }
  return clientPromise;
}

let clientPromise: Promise<MongoClient> | undefined;

export async function getClicksCollection() {
  const client = await getMongoClient();
  if (!client) return null;
  const dbName = process.env.MONGODB_DB || "linknamu";
  return client
    .db(dbName)
    .collection<{ linkId: string; count: number }>("clicks");
}
