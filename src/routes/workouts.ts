import express from "express";
import { dashboardPayload, workoutDto } from "../dto";
import { authRequired } from "../middleware";
import { getUserById } from "../repositories/userRepository";
import { getUserWorkouts, getWorkoutById, insertWorkout } from "../repositories/workoutRepository";
import { awardCompletedDailyMissions, awardWorkoutXp, xpForIntensity } from "../services/workoutService";
import type { Intensity } from "../types";
import { optionalString, requireString } from "../validators";

const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
const timeRegex = /^\d{2}:\d{2}$/;

export const workoutsRouter = express.Router();

workoutsRouter.get("/", authRequired(async (_req, res, user) => {
  const workouts = await getUserWorkouts(user.id);
  res.json(workouts.map(workoutDto));
}));

workoutsRouter.post("/", authRequired(async (req, res, user) => {
  try {
    const intensity = requireString(req.body.intensity, "intensity") as Intensity;
    if (!["Leve", "Moderado", "Intenso"].includes(intensity)) {
      res.status(400).json({ error: "Intensidade invalida." });
      return;
    }

    const date = requireString(req.body.date, "date", 10);
    const startTime = requireString(req.body.startTime, "startTime", 4);
    const endTime = requireString(req.body.endTime, "endTime", 4);

    if (!dateRegex.test(date)) {
      res.status(400).json({ error: "Data invalida. Use o formato YYYY-MM-DD." });
      return;
    }

    if (!timeRegex.test(startTime) || !timeRegex.test(endTime)) {
      res.status(400).json({ error: "Hora invalida. Use o formato HH:mm." });
      return;
    }

    const payload = {
      type: requireString(req.body.type, "type", 2),
      date,
      startTime,
      endTime,
      intensity,
      detail: optionalString(req.body.detail) || intensity,
      xp: xpForIntensity(intensity),
    };

    const workoutId = await insertWorkout({ userId: user.id, ...payload });

    await awardWorkoutXp(user.id, payload.xp);
    await awardCompletedDailyMissions(user.id, payload.date);

    const workout = await getWorkoutById(workoutId);
    const updatedUser = await getUserById(user.id);
    if (!workout || !updatedUser) throw new Error("Usuario nao encontrado.");

    res.status(201).json({
      workout: workoutDto(workout),
      ...(await dashboardPayload(updatedUser)),
    });
  } catch (error) {
    res.status(400).json({ error: error instanceof Error ? error.message : "Treino invalido." });
  }
}));
