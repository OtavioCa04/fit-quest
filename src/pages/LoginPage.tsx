import { useState } from "react";
import { Zap } from "lucide-react";
import { api, saveToken } from "../hooks/useAuth";
import { Button, Field, Logo, PasswordField } from "../components/ui";
import type { AuthResponse, DashboardData, Screen } from "../types";

export function LoginPage({ onMode, onLogin }: { onMode: (screen: Screen) => void; onLogin: (data: DashboardData) => void }) {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    try {
      setError("");
      setLoading(true);
      const data = await api<AuthResponse>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ identifier: username || email, password }),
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
        </div>
        <div className="space-y-5">
          <Field label="Usuario" value={username} onChange={setUsername} placeholder="Seu nome de usuario" />
          <PasswordField label="Senha" value={password} onChange={setPassword} visible={showPassword} onToggle={() => setShowPassword((value) => !value)} placeholder="********" />
          {error && <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-100">{error}</p>}
          <Button onClick={submit} disabled={loading}>{loading ? "AGUARDE..." : "ENTRAR"} <Zap size={26} /></Button>
          <button className="w-full py-4 text-center text-lg font-black uppercase tracking-[0.16em] text-[#00e676]" onClick={() => onMode("register")}>Nao possuo uma conta</button>
        </div>
      </section>
    </main>
  );
}
