import { Lock, Trophy, X } from "lucide-react";
import type { Achievement } from "../types";

export function AchievementCard({ achievement, onSelect }: { achievement: Achievement; onSelect: (achievement: Achievement) => void }) {
  const percent = Math.min(100, Math.round((achievement.progress / achievement.target) * 100));
  return (
    <button type="button" onClick={() => onSelect(achievement)} className={`rounded-3xl border border-[#353437] bg-[#1c1b1d] p-5 text-center transition active:scale-[0.98] ${achievement.unlocked ? "" : "opacity-70"}`}>
      <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#2a2a2c]">
        {achievement.unlocked ? <Trophy className="text-[#ffdb3c]" size={36} fill="currentColor" /> : <Lock className="text-[#bacbb9]" size={34} />}
      </div>
      <h3 className="mb-5 min-h-12 text-lg font-black uppercase">{achievement.title}</h3>
      <div className="mb-2 h-2 rounded-full bg-[#353437]">
        <div className="h-full rounded-full bg-[#00e676]" style={{ width: `${percent}%` }} />
      </div>
      <p className={achievement.unlocked ? "text-lg font-black text-[#75ff9e]" : "text-lg font-bold text-[#d7ded2]"}>{achievement.label}</p>
    </button>
  );
}

export function AchievementDetail({ achievement, onClose }: { achievement: Achievement; onClose: () => void }) {
  const percent = Math.min(100, Math.round((achievement.progress / achievement.target) * 100));
  const progress = Math.min(achievement.progress, achievement.target);

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/70 px-4 pb-4">
      <section className="mx-auto w-full max-w-md rounded-3xl border border-[#353437] bg-[#1c1b1d] p-5 shadow-2xl">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#00e676]">Detalhe da conquista</p>
            <h3 className="mt-2 text-2xl font-black uppercase leading-tight">{achievement.title}</h3>
          </div>
          <button type="button" onClick={onClose} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2a2a2c] text-[#d7ded2]" aria-label="Fechar">
            <X size={22} />
          </button>
        </div>
        <p className="text-base font-bold leading-relaxed text-[#d7ded2]">{achievement.description}</p>
        <div className="mt-5 rounded-2xl bg-[#141416] p-4">
          <div className="mb-2 flex items-center justify-between text-sm font-black">
            <span className="text-[#75ff9e]">{progress}/{achievement.target}</span>
            <span className="text-[#d7ded2]">{percent}%</span>
          </div>
          <div className="h-3 rounded-full bg-[#353437]">
            <div className="h-full rounded-full bg-[#00e676]" style={{ width: `${percent}%` }} />
          </div>
          <p className="mt-3 text-sm font-black uppercase text-[#ffdb3c]">{achievement.unlocked ? "Conquista completa" : achievement.label}</p>
        </div>
      </section>
    </div>
  );
}
