import { buildDailyMissions } from "../achievements";
import { insertMissionReward } from "../repositories/missionRepository";
import { incrementUserXp } from "../repositories/userRepository";
import { getUserWorkouts } from "../repositories/workoutRepository";
import type { Intensity } from "../types";

export function xpForIntensity(intensity: Intensity) {
  return { Leve: 25, Moderado: 50, Intenso: 75 }[intensity] || 50;
}

export async function awardWorkoutXp(userId: number, xp: number) {
  await incrementUserXp(userId, xp);
}

export async function awardCompletedDailyMissions(userId: number, rewardDate: string) {
  const workouts = await getUserWorkouts(userId);
  const completedMissions = buildDailyMissions(workouts, rewardDate).filter(
    (mission) => mission.completed,
  );

  if (completedMissions.length === 0) return 0;

  let awardedXp = 0;
  for (const mission of completedMissions) {
    const affectedRows = await insertMissionReward(userId, mission.id, rewardDate, mission.reward);
    if (affectedRows > 0) awardedXp += mission.reward;
  }

  if (awardedXp > 0) {
    await incrementUserXp(userId, awardedXp);
  }

  return awardedXp;
}
