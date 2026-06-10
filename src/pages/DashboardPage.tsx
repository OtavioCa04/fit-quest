import { useState } from "react";
import { Flame, Plus, Zap } from "lucide-react";
import { AchievementCard, AchievementDetail } from "../components/AchievementCard";
import { MissionList } from "../components/MissionList";
import { Shell } from "../components/Navbar";
import { WorkoutCard } from "../components/WorkoutCard";
import { WorkoutForm } from "../components/WorkoutForm";
import type { Achievement, DashboardData, Screen } from "../types";

function XpChip({ xp }: { xp: number }) {
  return <div className="flex shrink-0 items-center gap-2 rounded-full border border-[#3b3b40] bg-[#242428] px-3 py-2 text-sm font-black text-[#ffdb3c]"><Zap size={16} fill="currentColor" /><span>{xp.toLocaleString("pt-BR")}</span><span className="text-xs text-[#fff06a]">XP</span></div>;
}

export function DashboardPage({ data, applyData, screen, setScreen }: { data: DashboardData; applyData: (data: DashboardData) => void; screen: Screen; setScreen: (screen: Screen) => void }) {
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);

  if (screen === "workout") {
    return <Shell screen="workout" setScreen={setScreen}><WorkoutForm data={data} applyData={applyData} setScreen={setScreen} /></Shell>;
  }

  if (screen === "achievements") {
    return (
      <Shell screen="achievements" setScreen={setScreen}>
        <div className="mb-6 flex items-center justify-between gap-3"><h2 className="min-w-0 text-3xl font-black uppercase leading-none">Conquistas</h2><XpChip xp={data.user.xp} /></div>
        <section className="mb-8 rounded-3xl border border-[#353437] bg-[#1c1b1d] p-6">
          <p className="text-lg font-bold uppercase text-[#d7ded2]">Status atual</p>
          <h3 className="mt-2 text-3xl font-black text-[#75ff9e]">Mestre da Trilha</h3>
          <p className="mt-2 text-lg font-bold text-[#d7ded2]">{data.user.achievementsCount}/{data.achievements.length} Desafios Completos</p>
        </section>
        <div className="grid grid-cols-2 gap-5">{data.achievements.map((achievement) => <div key={achievement.id}><AchievementCard achievement={achievement} onSelect={setSelectedAchievement} /></div>)}</div>
        {selectedAchievement && <AchievementDetail achievement={selectedAchievement} onClose={() => setSelectedAchievement(null)} />}
      </Shell>
    );
  }

  if (screen === "missions") {
    return (
      <Shell screen="missions" setScreen={setScreen}>
        <div className="mb-6 flex items-center justify-between gap-3"><h2 className="min-w-0 text-3xl font-black uppercase leading-none">Missoes</h2><XpChip xp={data.user.xp} /></div>
        <MissionList data={data} />
      </Shell>
    );
  }

  return (
    <Shell screen="home" setScreen={setScreen}>
      <section className="mb-10 rounded-3xl border border-[#353437] bg-[#1c1b1d] p-5">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-[#00e676]/10 p-4 text-[#00e676]"><Flame size={34} fill="currentColor" /></div>
          <div><p className="text-xl font-black"><span className="text-[#00e676]">{data.user.streak}</span> DIAS SEGUIDOS</p><p className="text-lg font-bold text-[#d7ded2]">Mantenha o ritmo!</p></div>
        </div>
      </section>
      <h2 className="mb-6 text-4xl font-black uppercase">Ultimos treinos</h2>
      <div className="space-y-5">
        {data.workouts.length === 0 && <p className="rounded-3xl bg-[#1c1b1d] p-8 text-center text-[#bacbb9]">Nenhum treino cadastrado ainda.</p>}
        {data.workouts.slice(0, 6).map((workout) => <div key={workout.id}><WorkoutCard workout={workout} user={data.user} /></div>)}
      </div>
      <button onClick={() => setScreen("workout")} className="mx-auto mt-24 flex h-16 w-72 items-center justify-center gap-3 rounded-2xl bg-[#00e676] text-xl font-black uppercase tracking-widest text-[#003318] neon-glow"><Plus /> Novo treino</button>
    </Shell>
  );
}
