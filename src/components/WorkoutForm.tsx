import { useState } from "react";
import { useWorkouts } from "../hooks/useWorkouts";
import { Avatar, Button, Field, Logo, SelectField } from "./ui";
import type { DashboardData, Intensity, Screen } from "../types";

const workoutTypes = ["Corrida", "Caminhada", "Musculacao", "Luta", "Bike", "Natacao", "Yoga", "HIIT", "Crossfit", "Outro"];
const detailByType: Record<string, { label: string; placeholder: string; inputType?: string }> = {
  Corrida: { label: "Quantos km correu?", placeholder: "Ex: 5", inputType: "number" },
  Caminhada: { label: "Quantos km caminhou?", placeholder: "Ex: 3", inputType: "number" },
  Musculacao: { label: "Grupo muscular", placeholder: "Ex: Peito/triceps" },
  Luta: { label: "Arte marcial", placeholder: "Ex: Jiu-jitsu, Muay Thai, Boxe" },
  Bike: { label: "Quantos km pedalou?", placeholder: "Ex: 12", inputType: "number" },
  Natacao: { label: "Distancia nadada", placeholder: "Ex: 800 metros" },
  Yoga: { label: "Tipo de pratica", placeholder: "Ex: Hatha, Vinyasa" },
  HIIT: { label: "Foco do treino", placeholder: "Ex: Cardio, corpo inteiro" },
  Crossfit: { label: "WOD/treino", placeholder: "Ex: Fran, Metcon" },
  Outro: { label: "Detalhe do treino", placeholder: "Descreva o treino" },
};

export function WorkoutForm({ data, applyData, setScreen }: { data: DashboardData; applyData: (data: DashboardData) => void; setScreen: (screen: Screen) => void }) {
  const [type, setType] = useState("");
  const [detail, setDetail] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [intensity, setIntensity] = useState<Intensity>("Moderado");
  const { createWorkout, error, loading } = useWorkouts(applyData);
  const detailConfig = detailByType[type] || { label: "Detalhe", placeholder: "Escolha um tipo de treino primeiro" };

  const updateType = (value: string) => {
    setType(value);
    setDetail("");
  };

  const save = async () => {
    const ok = await createWorkout({ type, detail, date, startTime, endTime, intensity });
    if (!ok) return;
    setType("");
    setDetail("");
    setStartTime("");
    setEndTime("");
    setScreen("home");
  };

  return (
    <>
      <div className="mb-6 flex items-start gap-4">
        <Logo small />
        <h2 className="text-4xl font-black uppercase text-[#75ff9e]">Cadastrar novo treino</h2>
      </div>
      <section className="rounded-3xl bg-[#19191c] p-6 shadow-2xl">
        <div className="mb-8 flex justify-center"><Avatar user={data.user} /></div>
        <div className="space-y-5">
          <SelectField label="Tipo de treino" value={type} onChange={updateType} options={workoutTypes} />
          <Field label={detailConfig.label} value={detail} onChange={setDetail} type={detailConfig.inputType || "text"} placeholder={detailConfig.placeholder} />
          <Field label="Data do treino" value={date} onChange={setDate} type="date" />
          <div className="grid grid-cols-2 gap-3">
            <Field label="Inicio" value={startTime} onChange={setStartTime} type="time" compact />
            <Field label="Termino" value={endTime} onChange={setEndTime} type="time" compact />
          </div>
          <div>
            <p className="mb-3 ml-2 text-sm font-black uppercase tracking-[0.14em] text-[#d7ded2]">Nivel de intensidade</p>
            <div className="grid grid-cols-3 gap-3">
              {(["Leve", "Moderado", "Intenso"] as const).map((item) => (
                <button key={item} onClick={() => setIntensity(item)} className={`h-16 rounded-2xl text-lg font-black ${intensity === item ? "border border-[#00e676] bg-[#1f2222] text-[#00e676]" : "bg-[#2a2a2c] text-white"}`}>
                  {item}
                </button>
              ))}
            </div>
          </div>
          {error && <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-100">{error}</p>}
          <Button onClick={save} disabled={loading}>{loading ? "SALVANDO..." : "CADASTRAR TREINO"}</Button>
        </div>
      </section>
    </>
  );
}
