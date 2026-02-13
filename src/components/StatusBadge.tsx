import React from "react";
import type { UserStatus } from "../types";

interface StatusBadgeProps {
  status: UserStatus;
}

const StatusBadge: React.FC<StatusBadgeProps> = React.memo(({ status }) => {
  const styles = {
    Active: "bg-emerald-900/30 text-emerald-400 border-emerald-500",
    Pending: "bg-amber-900/30 text-amber-400 border-amber-500",
    Inactive: "bg-slate-900/30 text-slate-400 border-slate-400",
    Banned: "bg-red-900/30 text-red-400 border-red-500",
  };

  const dotColors = {
    Active: "bg-emerald-500",
    Pending: "bg-amber-500",
    Inactive: "bg-slate-400",
    Banned: "bg-red-500",
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${dotColors[status]} mr-1.5`}
      ></span>
      {status}
    </span>
  );
});

export default StatusBadge;
