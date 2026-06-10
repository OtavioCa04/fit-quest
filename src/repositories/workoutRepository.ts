import type mysql from "mysql2/promise";
import { pool } from "../db";
import type { WorkoutRow } from "../types";

export async function getUserWorkouts(userId: number) {
  const [rows] = await pool.query<mysql.RowDataPacket[]>(
    "SELECT * FROM workouts WHERE user_id = ? ORDER BY date DESC, id DESC",
    [userId]
  );
  return rows as WorkoutRow[];
}

export async function insertWorkout(workout: {
  userId: number;
  type: string;
  date: string;
  startTime: string;
  endTime: string;
  intensity: string;
  detail: string;
  xp: number;
}) {
  const [result] = await pool.query<mysql.ResultSetHeader>(
    "INSERT INTO workouts (user_id, type, date, start_time, end_time, intensity, detail, xp) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    [workout.userId, workout.type, workout.date, workout.startTime, workout.endTime, workout.intensity, workout.detail, workout.xp]
  );
  return result.insertId;
}

export async function getWorkoutById(workoutId: number) {
  const [rows] = await pool.query<mysql.RowDataPacket[]>("SELECT * FROM workouts WHERE id = ?", [workoutId]);
  return (rows[0] as WorkoutRow | undefined) || null;
}
