import React, { useMemo } from "react";
import type { User } from "../types";
import StatusBadge from "./StatusBadge";

interface UserRowProps {
  user: User;
  style: React.CSSProperties;
  onClick: (user: User) => void;
}

const calculatePerformanceIndex = (age: number, id: string) => {
  let total = 0;
  for (let i = 0; i < 500000; i++) {
    total += Math.sqrt(i);
  }
  return Math.floor((total % 100) + age + parseInt(id.slice(-2)));
};

const UserRow: React.FC<UserRowProps> = React.memo(
  ({ user, style, onClick }) => {
    const performanceIndex = useMemo(
      () => calculatePerformanceIndex(user.age, user.id),
      [user.age, user.id],
    );

    return (
      <div
        style={style}
        className="grid grid-cols-12 gap-4 px-6 items-center hover:bg-slate-800/40 border-b border-slate-800/60 transition-colors group cursor-pointer"
        onClick={() => onClick(user)}
      >
        <div className="col-span-1 font-mono text-[10px] text-slate-500">
          #{user.id}
        </div>
        <div className="col-span-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#135bec]/10 flex items-center justify-center text-[#135bec] font-bold text-xs shrink-0">
            {user.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </div>
          <div className="truncate">
            <p className="text-sm font-medium truncate">{user.name}</p>
            <p className="text-[10px] text-slate-400 truncate">
              {user.country}
            </p>
          </div>
        </div>
        <div className="col-span-3 text-sm text-slate-500 truncate">
          {user.email}
        </div>
        <div className="col-span-1 text-sm text-center font-medium">
          {user.age}
        </div>
        <div className="col-span-2 text-center">
          <div className="flex flex-col items-center gap-1">
            <StatusBadge status={user.status} />
            <span className="text-[9px] text-slate-400 font-bold uppercase">
              Index: {performanceIndex}
            </span>
          </div>
        </div>
        <div className="col-span-2 text-right">
          <button className="px-3 py-1 bg-slate-800 rounded text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
            EDIT
          </button>
        </div>
      </div>
    );
  },
);

export default UserRow;
