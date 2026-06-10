import { pool } from "../db";

export async function createSession(token: string, userId: number) {
  await pool.query("INSERT INTO sessions (token, user_id) VALUES (?, ?)", [token, userId]);
}

export async function deleteSession(token: string) {
  await pool.query("DELETE FROM sessions WHERE token = ?", [token]);
}

export async function deleteExpiredSessions() {
  await pool.query("DELETE FROM sessions WHERE created_at < NOW() - INTERVAL 30 DAY");
}

export async function getSessionByToken(token: string) {
  const [rows] = await pool.query(
    "SELECT user_id FROM sessions WHERE token = ? AND created_at > NOW() - INTERVAL 30 DAY LIMIT 1",
    [token]
  );
  return ((rows as Array<{ user_id: number }>)[0]) || null;
}
