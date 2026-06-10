import { Zap } from "lucide-react";
import { Avatar } from "./ui";
import type { UserAccount, Workout } from "../types";

export function WorkoutCard({ workout, user }: { workout: Workout; user: UserAccount }) {
  return (
    <article className="flex items-center gap-4 rounded-3xl border-l-4 border-[#00e676] bg-[#1c1b1d] p-5">
      <Avatar user={user} size="sm" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-black uppercase text-[#bacbb9]">{workout.date}</p>
        <p className="text-base font-bold text-white">{workout.startTime} - {workout.endTime}</p>
        <p className="break-words text-lg font-black uppercase">{workout.type} - {workout.detail}</p>
      </div>
      <div className="text-center text-[#00e676]">
        <p className="text-xl font-black">+{workout.xp}</p>
        <p className="font-black">XP</p>
        <Zap className="mx-auto mt-1" fill="currentColor" />
      </div>
    </article>
  );
}
