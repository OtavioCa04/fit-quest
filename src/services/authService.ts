import crypto from "crypto";
import type { Request } from "express";
import { createSession, deleteExpiredSessions, deleteSession } from "../repositories/sessionRepository";

export function hashPassword(password: string, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.pbkdf2Sync(password, salt, 100_000, 64, "sha512").toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, storedHash: string) {
  const [salt, hash] = storedHash.split(":");
  if (!salt || !hash) return false;
  const candidate = hashPassword(password, salt).split(":")[1];
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(candidate, "hex"));
}

export async function createToken(userId: number) {
  await deleteExpiredSessions();
  const token = crypto.randomUUID();
  await createSession(token, userId);
  return token;
}

export function getBearerToken(req: Request) {
  const header = req.header("authorization");
  return header?.startsWith("Bearer ") ? header.slice("Bearer ".length) : null;
}

export async function deleteToken(token: string) {
  await deleteExpiredSessions();
  await deleteSession(token);
}
