import { useState } from "react";
import { Zap } from "lucide-react";
import { api, saveToken } from "../hooks/useAuth";
import { Button, Field, Logo, PasswordField, passwordChecks, passwordIsStrong } from "../components/ui";
import type { AuthResponse, DashboardData, Screen } from "../types";

export function RegisterPage({ onMode, onLogin }: { onMode: (screen: Screen) => void; onLogin: (data: DashboardData) => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    try {
      setError("");
      setLoading(true);
      if (!passwordIsStrong(password)) throw new Error("A senha ainda nao atende todos os requisitos.");
      if (password !== confirmPassword) throw new Error("As senhas nao conferem.");
      const data = await api<AuthResponse>("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, username, password }),
      });
      saveToken(data.token);
      onLogin(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Nao foi possivel continuar.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_50%_15%,#073622_0%,#101012_38%,#0d0d0f_100%)] px-8 py-10 text-white">
      <section className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-md flex-col justify-center">
        <div className="mb-10 flex flex-col items-center">
          <Logo />
          <h1 className="mt-6 text-5xl font-black tracking-tight text-[#00e676]">FITQUEST</h1>
          <p className="mt-2 text-lg font-black uppercase tracking-[0.12em] text-[#d7ded2]">Inicie sua jornada agora</p>
        </div>
        <div className="space-y-5">
          <Field label="Nome completo" value={name} onChange={setName} placeholder="Seu nome" />
          <Field label="Email" value={email} onChange={setEmail} type="email" placeholder="seu@email.com" />
          <Field label="Nome de usuario" value={username} onChange={setUsername} placeholder="@heroi_da_academia" />
          <PasswordField label="Senha" value={password} onChange={setPassword} visible={showPassword} onToggle={() => setShowPassword((value) => !value)} placeholder="********" />
          <div className="grid grid-cols-2 gap-2 rounded-2xl border border-[#303438] bg-[#151618] p-3">
            {passwordChecks(password).map((check) => <span key={check.label} className={`text-xs font-black uppercase tracking-wider ${check.valid ? "text-[#00e676]" : "text-[#858b88]"}`}>{check.valid ? "OK" : "--"} {check.label}</span>)}
          </div>
          <PasswordField label="Confirmar" value={confirmPassword} onChange={setConfirmPassword} visible={showConfirmPassword} onToggle={() => setShowConfirmPassword((value) => !value)} placeholder="********" />
          {error && <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-100">{error}</p>}
          <Button onClick={submit} disabled={loading}>{loading ? "AGUARDE..." : "CRIAR CONTA"} <Zap size={26} /></Button>
          <button className="w-full py-4 text-center text-lg font-black uppercase tracking-[0.16em] text-[#00e676]" onClick={() => onMode("login")}>Ja possui uma conta? Entre aqui</button>
        </div>
      </section>
    </main>
  );
}
