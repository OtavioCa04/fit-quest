import React from "react";
import { CalendarCheck2, CheckCircle2, Clock3, Dumbbell, Flame, Route, Target } from "lucide-react";
import { buildDailyMissions } from "../achievements";
import type { DashboardData } from "../types";

function MissionProgressCard({ mission }: { mission: { icon: React.ComponentType<{ size?: number; className?: string }>; title: string; description: string; progress: number; target: number; reward: number; color: string } }) {
  const Icon = mission.icon;
  const cappedProgress = Math.min(mission.progress, mission.target);
  const percent = Math.min(100, Math.round((cappedProgress / mission.target) * 100));

  return (
    <article className="rounded-3xl border border-[#353437] bg-[#1c1b1d] p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-2xl font-black uppercase leading-tight text-white">{mission.title}</h3>
          <div className="mt-2 flex items-center gap-2">
            <Icon className="shrink-0 text-[#ffdb3c]" size={24} />
            <p className="text-sm font-bold text-[#d7ded2]">{mission.description}</p>
          </div>
        </div>
        <div className="shrink-0 rounded-full bg-[#302b17] px-3 py-2 text-center text-xs font-black leading-none text-[#ffdb3c]">+{mission.reward}<br />XP</div>
      </div>
      <div className="mb-2 flex items-center justify-between text-xs font-black">
        <span style={{ color: mission.color }}>{cappedProgress}/{mission.target}</span>
        <span className="text-[#d7ded2]">{percent}%</span>
      </div>
      <div className="h-3 rounded-full bg-[#353437]">
        <div className="h-full rounded-full" style={{ width: `${percent}%`, backgroundColor: mission.color }} />
      </div>
    </article>
  );
}

function DailyMissionCard({ mission }: { mission: { icon: React.ComponentType<{ size?: number; className?: string }>; title: string; description: string; progress: number; target: number; reward: number; suffix?: string } }) {
  const Icon = mission.icon;
  const percent = Math.min(100, Math.round((mission.progress / mission.target) * 100));
  const done = mission.progress >= mission.target;
  const progressLabel = `${Math.min(mission.progress, mission.target).toLocaleString("pt-BR")}/${mission.target.toLocaleString("pt-BR")}${mission.suffix ? ` ${mission.suffix}` : ""}`;

  return (
    <article className="rounded-3xl border border-[#353437] bg-[#1c1b1d] p-4">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#00e676]/10 text-[#00e676]"><Icon size={24} /></div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h4 className="truncate text-base font-black uppercase text-white">{mission.title}</h4>
              <p className="mt-1 text-xs font-bold text-[#d7ded2]">{mission.description}</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-sm font-black text-white">{progressLabel}</p>
              <p className="text-xs font-black text-[#00e676]">+{mission.reward} XP</p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <div className="h-2 flex-1 rounded-full bg-[#353437]">
              <div className="h-full rounded-full bg-[#00e676]" style={{ width: `${percent}%` }} />
            </div>
            <CheckCircle2 size={20} className={done ? "text-[#00e676]" : "text-[#4c4d52]"} />
          </div>
        </div>
      </div>
    </article>
  );
}

export function MissionList({ data }: { data: DashboardData }) {
  const missionIcons = { "daily-workout": Dumbbell, "time-window": Clock3, "daily-km": Route, "streak-3": CalendarCheck2 };
  const dailyMissions = buildDailyMissions(data.workouts).map((mission) => ({ ...mission, icon: missionIcons[mission.id as keyof typeof missionIcons] || Target }));
  const featuredMissions = [
    { icon: Flame, title: "Primeiro passo", description: "Cadastre seu primeiro treino no FitQuest", progress: Math.min(data.workouts.length, 1), target: 1, reward: 500, color: "#00e676" },
    { icon: Dumbbell, title: "Treinamento de heroi", description: "Complete 3 treinos de alta intensidade", progress: data.workouts.filter((workout) => workout.intensity === "Intenso").length, target: 3, reward: 1200, color: "#ffdb3c" },
  ];

  return (
    <>
      <section className="mb-8 space-y-5">{featuredMissions.map((mission) => <div key={mission.title}><MissionProgressCard mission={mission} /></div>)}</section>
      <section className="mb-8">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xl font-black uppercase tracking-[0.12em] text-[#d7ded2]">Missoes diarias</h3>
        </div>
        <div className="space-y-4">{dailyMissions.map((mission) => <div key={mission.title}><DailyMissionCard mission={mission} /></div>)}</div>
      </section>
    </>
  );
}
