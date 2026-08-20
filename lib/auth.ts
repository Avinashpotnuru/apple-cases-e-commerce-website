import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { getDatabase } from "@/lib/mongodb";

export type Role = "user" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  username?: string;
  role: Role;
  createdAt: Date;
};

export type AuthUser = {
  id: string;
  email: string;
  role: Role;
};

type UserDoc = {
  id: string;
  name: string;
  email: string;
  username?: string;
  passwordHash: string;
  role: Role;
  refreshTokens: { hash: string; expiresAt: Date; createdAt: Date }[];
  createdAt: Date;
};

const envAccessSecret = process.env.JWT_SECRET;
const envRefreshSecret = process.env.JWT_REFRESH_SECRET;
if (!envAccessSecret) throw new Error("Missing JWT_SECRET environment variable.");
if (!envRefreshSecret) throw new Error("Missing JWT_REFRESH_SECRET environment variable.");
const accessSecret: string = envAccessSecret;
const refreshSecret: string = envRefreshSecret;

export const ACCESS_TOKEN_TTL = 15 * 60;
export const REFRESH_TOKEN_TTL = 7 * 24 * 60 * 60;

export const ACCESS_COOKIE = "caseaura_access";
export const REFRESH_COOKIE = "caseaura_refresh";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function signAccessToken(user: AuthUser): string {
  return jwt.sign(user, accessSecret, { expiresIn: ACCESS_TOKEN_TTL });
}

export function signRefreshToken(user: AuthUser): string {
  return jwt.sign(user, refreshSecret, { expiresIn: REFRESH_TOKEN_TTL });
}

export function verifyAccessToken(token: string): AuthUser {
  return jwt.verify(token, accessSecret) as unknown as AuthUser;
}

export function verifyRefreshToken(token: string): AuthUser {
  return jwt.verify(token, refreshSecret) as unknown as AuthUser;
}

export function hashRefreshToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function issueTokens(user: { id: string; email: string; role: Role }) {
  const auth: AuthUser = { id: user.id, email: user.email, role: user.role };
  return { accessToken: signAccessToken(auth), refreshToken: signRefreshToken(auth) };
}

export function authCookieHeaders(tokens: { accessToken: string; refreshToken: string }): string[] {
  return [
    `${ACCESS_COOKIE}=${tokens.accessToken}; Max-Age=${ACCESS_TOKEN_TTL}; ${serializeOptions()}`,
    `${REFRESH_COOKIE}=${tokens.refreshToken}; Max-Age=${REFRESH_TOKEN_TTL}; ${serializeOptions()}`,
  ];
}

export function clearAuthCookieHeaders(): string[] {
  return [
    `${ACCESS_COOKIE}=; Max-Age=0; ${serializeOptions()}`,
    `${REFRESH_COOKIE}=; Max-Age=0; ${serializeOptions()}`,
  ];
}

function serializeOptions() {
  const parts = ["Path=/"];
  if (cookieOptions.httpOnly) parts.push("HttpOnly");
  if (cookieOptions.secure) parts.push("Secure");
  parts.push("SameSite=Lax");
  return parts.join("; ");
}

export async function getAuthUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ACCESS_COOKIE)?.value;
  if (!token) return null;
  try {
    return verifyAccessToken(token);
  } catch {
    return null;
  }
}

async function users() {
  const db = await getDatabase();
  return db.collection<UserDoc>("users");
}

export async function createUser(input: {
  name: string;
  email: string;
  username?: string;
  password: string;
  role?: Role;
}): Promise<User> {
  const passwordHash = await hashPassword(input.password);
  const user: UserDoc = {
    id: crypto.randomUUID(),
    name: input.name,
    email: input.email.toLowerCase(),
    ...(input.username ? { username: input.username.toLowerCase() } : {}),
    passwordHash,
    role: input.role ?? "user",
    refreshTokens: [],
    createdAt: new Date(),
  };
  await (await users()).insertOne(user);
  return toUser(user);
}

export async function findUserByIdentifier(identifier: string): Promise<UserDoc | null> {
  const value = identifier.toLowerCase();
  return (await users()).findOne({ $or: [{ email: value }, { username: value }] });
}

export async function findUserById(id: string): Promise<UserDoc | null> {
  return (await users()).findOne({ id });
}

export async function findUserByEmail(email: string): Promise<UserDoc | null> {
  return (await users()).findOne({ email: email.toLowerCase() });
}

export async function storeRefreshToken(id: string, tokenHash: string): Promise<void> {
  const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL * 1000);
  await (await users()).updateOne(
    { id },
    { $push: { refreshTokens: { hash: tokenHash, expiresAt, createdAt: new Date() } } },
  );
}

export async function hasRefreshToken(id: string, tokenHash: string): Promise<boolean> {
  const user = await (await users()).findOne({ id, "refreshTokens.hash": tokenHash });
  if (!user) return false;
  const entry = user.refreshTokens.find((t) => t.hash === tokenHash);
  return !!entry && entry.expiresAt.getTime() > Date.now();
}

export async function revokeRefreshToken(id: string, tokenHash: string): Promise<void> {
  await (await users()).updateOne({ id }, { $pull: { refreshTokens: { hash: tokenHash } } });
}

export async function revokeAllRefreshTokens(id: string): Promise<void> {
  await (await users()).updateOne({ id }, { $set: { refreshTokens: [] } });
}

export function toUser(user: UserDoc): User {
  return { id: user.id, name: user.name, email: user.email, username: user.username, role: user.role, createdAt: user.createdAt };
}