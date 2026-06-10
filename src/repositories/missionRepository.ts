import type mysql from "mysql2/promise";
import { pool } from "../db";

export async function insertMissionReward(userId: number, missionId: string, rewardDate: string, xp: number) {
  const [result] = await pool.query<mysql.ResultSetHeader>(
    "INSERT IGNORE INTO daily_mission_rewards (user_id, mission_id, reward_date, xp) VALUES (?, ?, ?, ?)",
    [userId, missionId, rewardDate, xp]
  );
  return result.affectedRows;
}

export async function getMissionRewardsByUserAndDate(userId: number, rewardDate: string) {
  const [rows] = await pool.query<mysql.RowDataPacket[]>(
    "SELECT * FROM daily_mission_rewards WHERE user_id = ? AND reward_date = ?",
    [userId, rewardDate]
  );
  return rows;
}
