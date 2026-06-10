import type mysql from "mysql2/promise";
import { pool } from "../db";
import type { UserRow } from "../types";

export async function getUserById(userId: number) {
  const [rows] = await pool.query<mysql.RowDataPacket[]>("SELECT * FROM users WHERE id = ?", [userId]);
  return (rows[0] as UserRow | undefined) || null;
}

export async function updateUser(user: Pick<UserRow, "id" | "name" | "phone" | "bio" | "avatar_data">) {
  await pool.query(
    "UPDATE users SET name = ?, phone = ?, bio = ?, avatar_data = ? WHERE id = ?",
    [user.name, user.phone, user.bio, user.avatar_data, user.id]
  );
}

export async function incrementUserXp(userId: number, xp: number) {
  await pool.query("UPDATE users SET xp = xp + ? WHERE id = ?", [xp, userId]);
}

export async function createUser(user: Pick<UserRow, "name" | "username" | "email" | "password_hash" | "bio">) {
  const [result] = await pool.query<mysql.ResultSetHeader>(
    "INSERT INTO users (name, username, email, password_hash, bio) VALUES (?, ?, ?, ?, ?)",
    [user.name, user.username, user.email, user.password_hash, user.bio]
  );
  return result.insertId;
}

export async function getUserByUsernameOrEmail(identifier: string, username: string) {
  const [rows] = await pool.query<mysql.RowDataPacket[]>(
    "SELECT * FROM users WHERE LOWER(email) = ? OR LOWER(username) = ? LIMIT 1",
    [identifier, username.toLowerCase()]
  );
  return (rows[0] as UserRow | undefined) || null;
}

export async function userExistsByUsernameOrEmail(username: string, email: string) {
  const [existing] = await pool.query<mysql.RowDataPacket[]>(
    "SELECT id FROM users WHERE username = ? OR email = ? LIMIT 1",
    [username, email]
  );
  return existing.length > 0;
}
