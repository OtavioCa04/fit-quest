import React from "react";
import { Eye, EyeOff } from "lucide-react";
import type { UserAccount } from "../types";

export const defaultAvatar =
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=400&q=80";
export const logoSrc = "/logo.png";

export function Logo({ small = false }: { small?: boolean }) {
  return (
    <div className={`relative ${small ? "h-14 w-14" : "h-36 w-36"} flex items-center justify-center`}>
      <div className="absolute inset-0 rounded-full bg-[#00e676]/25 blur-2xl" />
      <img src={logoSrc} alt="FitQuest" className="relative h-full w-full object-contain drop-shadow-[0_0_28px_rgba(0,230,118,0.38)]" />
    </div>
  );
}

export function Avatar({ user, size = "lg" }: { user?: UserAccount | null; size?: "sm" | "lg" }) {
  const src = user?.avatarData || defaultAvatar;
  const classes = size === "sm" ? "h-12 w-12" : "h-32 w-32";
  return <img src={src} alt="Avatar" className={`${classes} rounded-full border-4 border-[#00e676] object-cover shadow-[0_0_25px_rgba(0,230,118,0.35)]`} />;
}

export function Button({ children, onClick, disabled = false, danger = false }: { children: React.ReactNode; onClick?: () => void; disabled?: boolean; danger?: boolean }) {
  return (
    <button disabled={disabled} onClick={onClick} className={`h-16 w-full rounded-2xl font-black tracking-widest flex items-center justify-center gap-3 active:scale-95 transition disabled:opacity-50 ${danger ? "bg-[#93000a] text-white" : "bg-[#00e676] text-[#003318] neon-glow"}`}>
      {children}
    </button>
  );
}

export function Field({ label, value, onChange, type = "text", placeholder, compact = false }: { label: string; value: string; onChange: (value: string) => void; type?: string; placeholder?: string; compact?: boolean }) {
  return (
    <label className="block space-y-2">
      <span className={`ml-2 font-black uppercase text-[#d7ded2] ${compact ? "text-xs tracking-[0.08em]" : "text-sm tracking-[0.14em]"}`}>{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} type={type} placeholder={placeholder} className={`w-full rounded-2xl border border-[#3b4740] bg-[#1b1b1d] font-bold text-white outline-none transition placeholder:text-[#77777d] focus:border-[#00e676] ${compact ? "h-14 px-3 text-base" : "h-16 px-5 text-lg"}`} />
    </label>
  );
}

export function PasswordField({ label, value, onChange, visible, onToggle, placeholder }: { label: string; value: string; onChange: (value: string) => void; visible: boolean; onToggle: () => void; placeholder?: string }) {
  const Icon = visible ? EyeOff : Eye;
  return (
    <label className="block space-y-2">
      <span className="ml-2 text-sm font-black uppercase tracking-[0.14em] text-[#d7ded2]">{label}</span>
      <div className="relative">
        <input value={value} onChange={(event) => onChange(event.target.value)} type={visible ? "text" : "password"} placeholder={placeholder} className="h-16 w-full rounded-2xl border border-[#3b4740] bg-[#1b1b1d] px-5 pr-14 text-lg font-bold text-white outline-none transition placeholder:text-[#77777d] focus:border-[#00e676]" />
        <button type="button" onClick={onToggle} className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-[#d7ded2] transition hover:bg-[#2a2a2c] hover:text-[#00e676]" aria-label={visible ? "Ocultar senha" : "Mostrar senha"}>
          <Icon size={22} />
        </button>
      </div>
    </label>
  );
}

export function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) {
  return (
    <label className="block space-y-2">
      <span className="ml-2 text-sm font-black uppercase tracking-[0.14em] text-[#d7ded2]">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="h-16 w-full rounded-2xl border border-[#3b4740] bg-[#1b1b1d] px-5 text-lg font-bold text-white outline-none transition focus:border-[#00e676]">
        <option value="">Selecione</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  );
}

export function passwordChecks(password: string) {
  return [
    { label: "8 caracteres", valid: password.length >= 8 },
    { label: "1 maiuscula", valid: /[A-Z]/.test(password) },
    { label: "1 numero", valid: /[0-9]/.test(password) },
    { label: "1 caractere especial", valid: /[^A-Za-z0-9]/.test(password) },
  ];
}

export function passwordIsStrong(password: string) {
  return passwordChecks(password).every((check) => check.valid);
}
