import { useState } from "react";
import { api } from "./useAuth";
import type { DashboardData, Intensity, WorkoutResponse } from "../types";

export function useWorkouts(applyData: (data: DashboardData) => void) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const createWorkout = async (payload: {
    type: string;
    detail: string;
    date: string;
    startTime: string;
    endTime: string;
    intensity: Intensity;
  }) => {
    try {
      setError("");
      setLoading(true);
      const result = await api<WorkoutResponse>("/api/workouts", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      applyData(result);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao cadastrar treino.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { createWorkout, error, loading };
}
