import { useState } from "react";
import { Edit2, LogOut } from "lucide-react";
import { LevelBar } from "../components/LevelBar";
import { Shell } from "../components/Navbar";
import { api } from "../hooks/useAuth";
import { Avatar, Button, Field } from "../components/ui";
import type { DashboardData, Screen } from "../types";

export function ProfilePage({ data, applyData, logout, setScreen }: { data: DashboardData; applyData: (data: DashboardData) => void; logout: () => void; setScreen: (screen: Screen) => void }) {
  const [name, setName] = useState(data.user.name);
  const [phone, setPhone] = useState(data.user.phone);
  const [bio, setBio] = useState(data.user.bio);
  const [avatarData, setAvatarData] = useState(data.user.avatarData);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const onFile = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setAvatarData(String(reader.result || ""));
    reader.readAsDataURL(file);
  };

  const save = async () => {
    try {
      setError("");
      setSaved(false);
      const updated = await api<DashboardData>("/api/me", { method: "PATCH", body: JSON.stringify({ name, phone, bio, avatarData }) });
      applyData(updated);
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao salvar perfil.");
    }
  };

  return (
    <Shell screen="profile" setScreen={setScreen} centeredHeader>
      <section className="text-center">
        <label className="relative mx-auto block w-36 cursor-pointer">
          <Avatar user={{ ...data.user, avatarData }} />
          <input className="hidden" type="file" accept="image/*" onChange={(event) => onFile(event.target.files?.[0])} />
          <span className="absolute bottom-2 right-0 flex h-12 w-12 items-center justify-center rounded-full bg-[#00e676] text-[#003318]"><Edit2 size={22} /></span>
        </label>
        <h2 className="mt-6 text-4xl font-black uppercase text-[#75ff9e]">{data.user.name}</h2>
        <p className="text-lg font-black text-[#00e676]">{data.user.username}</p>
      </section>
      <LevelBar level={data.user.level} xp={data.user.xp} maxXp={data.user.maxXp} />
      <div className="space-y-5">
        <Field label="Nome" value={name} onChange={setName} />
        <Field label="Phone" value={phone} onChange={setPhone} placeholder="+55..." />
        <label className="block space-y-2">
          <span className="ml-2 text-sm font-black uppercase tracking-[0.14em] text-[#d7ded2]">Bio</span>
          <textarea value={bio} onChange={(event) => setBio(event.target.value)} className="min-h-32 w-full rounded-2xl border border-[#3b4740] bg-[#1b1b1d] p-5 text-lg font-bold text-white outline-none focus:border-[#00e676]" />
        </label>
        {error && <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-100">{error}</p>}
        {saved && <p className="rounded-2xl border border-[#00e676]/30 bg-[#00e676]/10 p-4 text-sm text-[#75ff9e]">Perfil salvo no banco.</p>}
        <Button onClick={save}>SALVAR PERFIL</Button>
        <Button onClick={logout} danger><LogOut /> SAIR</Button>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-5">
        <div className="rounded-3xl border-l-4 border-[#00e676] bg-[#1c1b1d] p-6"><p className="font-black uppercase tracking-widest text-[#d7ded2]">Conquistas</p><p className="mt-5 text-5xl font-black">{data.user.achievementsCount}</p></div>
        <div className="rounded-3xl border-l-4 border-[#00e676] bg-[#1c1b1d] p-6"><p className="font-black uppercase tracking-widest text-[#d7ded2]">Dias de treino</p><p className="mt-5 text-4xl font-black">{data.user.totalWorkouts}</p><p className="mt-2 text-[#00e676]">{data.user.streak} em sequencia</p></div>
      </div>
    </Shell>
  );
}
