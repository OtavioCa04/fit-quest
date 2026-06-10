import type { Request, Response } from "express";
import { getUserById } from "./repositories/userRepository";
import { getBearerToken } from "./services/authService";
import { deleteExpiredSessions, getSessionByToken } from "./repositories/sessionRepository";
import type { AuthenticatedHandler, UserRow } from "./types";

export async function getCurrentUser(req: Request): Promise<UserRow | null> {
  const token = getBearerToken(req);
  if (!token) return null;

  await deleteExpiredSessions();
  const session = await getSessionByToken(token);
  if (!session) return null;

  return getUserById(session.user_id);
}

export function authRequired(handler: AuthenticatedHandler) {
  return async (req: Request, res: Response) => {
    const user = await getCurrentUser(req);
    if (!user) {
      res.status(401).json({ error: "Voce precisa fazer login." });
      return;
    }
    await handler(req, res, user);
  };
}
