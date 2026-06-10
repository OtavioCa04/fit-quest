import { useEffect, useMemo, useState } from "react";
import { Zap } from "lucide-react";
import { useAuth } from "./hooks/useAuth";
import { DashboardPage } from "./pages/DashboardPage";
import { LoginPage } from "./pages/LoginPage";
import { ProfilePage } from "./pages/ProfilePage";
import { RegisterPage } from "./pages/RegisterPage";
import type { Screen } from "./types";

export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  const { data, setData, loading, logout } = useAuth();

  useEffect(() => {
    if (data && (screen === "login" || screen === "register")) setScreen("home");
    if (!data && screen !== "register") setScreen("login");
  }, [data, screen]);

  const syncedData = useMemo(() => {
    if (!data) return null;
    const totalXp = data.workouts.reduce((sum, workout) => sum + workout.xp, 0);
    return { ...data, user: { ...data.user, xp: Math.max(data.user.xp, totalXp) } };
  }, [data]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#101012] text-[#00e676]">
        <Zap className="animate-pulse" size={52} fill="currentColor" />
      </div>
    );
  }

  if (!syncedData) {
    const onLogin = setData;
    return screen === "register" ? (
      <RegisterPage onMode={setScreen} onLogin={onLogin} />
    ) : (
      <LoginPage onMode={setScreen} onLogin={onLogin} />
    );
  }

  if (screen === "profile") {
    return <ProfilePage data={syncedData} applyData={setData} logout={logout} setScreen={setScreen} />;
  }

  return <DashboardPage data={syncedData} applyData={setData} screen={screen} setScreen={setScreen} />;
}
