import { Db, MongoClient } from "mongodb";
import dns from "node:dns";

const uri = process.env.MONGODB_URI;
const databaseName = process.env.MONGODB_DB ?? "caseaura";
const dnsServer = process.env.MONGODB_DNS_SERVER;

if (!uri) throw new Error("Missing MONGODB_URI environment variable.");
if (dnsServer) dns.setServers([dnsServer]);

type MongoCache = { client: MongoClient; promise?: Promise<MongoClient> };
const globalForMongo = globalThis as typeof globalThis & { mongo?: MongoCache };

const mongo = globalForMongo.mongo ?? { client: new MongoClient(uri) };

if (process.env.NODE_ENV !== "production") globalForMongo.mongo = mongo;

export async function getDatabase(): Promise<Db> {
  mongo.promise ??= mongo.client.connect();
  const client = await mongo.promise;
  return client.db(databaseName);
}

export async function closeDatabaseConnection() {
  await mongo.client.close();
  mongo.promise = undefined;
}
