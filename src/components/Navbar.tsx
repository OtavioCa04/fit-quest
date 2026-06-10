import React from "react";
import { Home, Shield, Target, Trophy, User } from "lucide-react";
import { Logo } from "./ui";
import type { Screen } from "../types";

function Header({ centered = false }: { centered?: boolean }) {
  return (
    <header className="sticky top-0 z-30 h-20 border-b border-[#202125] bg-[#101012]/95 backdrop-blur">
      <div className="mx-auto flex h-full max-w-md items-center justify-between px-6">
        <Logo small />
        {centered && <h1 className="text-4xl font-black tracking-tight text-[#00e676]">FITQUEST</h1>}
        <Shield className="text-[#75ff9e]" size={32} />
      </div>
    </header>
  );
}

function BottomNav({ screen, setScreen }: { screen: Screen; setScreen: (screen: Screen) => void }) {
  const items = [
    { id: "home" as Screen, label: "Home", icon: Home },
    { id: "achievements" as Screen, label: "Conquistas", icon: Trophy },
    { id: "missions" as Screen, label: "Missoes", icon: Target },
    { id: "profile" as Screen, label: "Perfil", icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#2a2b2f] bg-[#101012]">
      <div className="mx-auto grid h-20 max-w-md grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;
          const active = screen === item.id;
          return (
            <button key={item.id} onClick={() => setScreen(item.id)} className={`flex flex-col items-center justify-center gap-1 text-xs font-bold ${active ? "text-[#00e676]" : "text-[#d7ded2]"}`}>
              <Icon size={26} fill={active ? "currentColor" : "none"} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export function Shell({ screen, setScreen, children, centeredHeader = false }: { screen: Screen; setScreen: (screen: Screen) => void; children: React.ReactNode; centeredHeader?: boolean }) {
  return (
    <main className="min-h-screen bg-[#101012] text-white">
      <Header centered={centeredHeader} />
      <div className="mx-auto max-w-md px-5 pb-28 pt-6">{children}</div>
      <BottomNav screen={screen} setScreen={setScreen} />
    </main>
  );
}
