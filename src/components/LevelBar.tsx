export function LevelBar({ level, xp, maxXp }: { level: number; xp: number; maxXp: number }) {
  const percent = Math.min(100, Math.round((xp / maxXp) * 100));

  return (
    <section className="my-8">
      <div className="mb-2 flex justify-between text-sm font-black uppercase tracking-widest text-[#d7ded2]">
        <span>Level {level}</span>
        <span>{xp.toLocaleString("pt-BR")} / {maxXp.toLocaleString("pt-BR")} XP</span>
      </div>
      <div className="h-3 rounded-full bg-[#353437]">
        <div className="h-full rounded-full bg-[#00e676]" style={{ width: `${percent}%` }} />
      </div>
    </section>
  );
}
