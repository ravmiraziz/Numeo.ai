import React, { useState, useCallback } from "react";
import type { User } from "../types";
import { useUserStore } from "../store/useUserStore";

interface UserModalProps {
  user: User;
  onClose: () => void;
}

const UserModal: React.FC<UserModalProps> = ({ user, onClose }) => {
  const [name, setName] = useState(user.name);
  const [age, setAge] = useState(user.age);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const updateUser = useUserStore((state) => state.updateUser);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setIsSubmitting(true);
      try {
        await updateUser(user.id, { name, age: Number(age) });
        onClose();
      } catch (err) {
      } finally {
        setIsSubmitting(false);
      }
    },
    [user.id, name, age, updateUser, onClose],
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg bg-slate-900 rounded-xl shadow-2xl border border-white/10 overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="px-8 py-6 border-b border-[#135bec]/10 flex justify-between items-center bg-[#135bec]/5">
          <div>
            <h2 className="text-xl font-bold">Edit User Details</h2>
            <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest">
              ID: <span className="font-mono text-[#135bec]">#{user.id}</span>
            </p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <span className="material-icons-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-2 tracking-wide">
                Full Name
              </label>
              <div className="relative group">
                <span className="material-icons-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg group-focus-within:text-[#135bec] transition-colors">
                  person
                </span>
                <input
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-[#135bec]/20 focus:border-[#135bec] transition-all outline-none"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-2 tracking-wide">
                Age
              </label>
              <div className="relative group">
                <span className="material-icons-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg group-focus-within:text-[#135bec] transition-colors">
                  calendar_today
                </span>
                <input
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-[#135bec]/20 focus:border-[#135bec] transition-all outline-none"
                  type="number"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  min="1"
                  max="120"
                  required
                />
              </div>
            </div>
          </div>

          <div className="p-4 bg-[#135bec]/5 rounded-lg border border-[#135bec]/10">
            <div className="flex items-center gap-3 mb-2">
              <span className="material-icons-outlined text-[#135bec] text-sm">
                info
              </span>
              <span className="text-[11px] font-bold uppercase text-[#135bec] tracking-wider">
                Optimistic Logic
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-400">
              Changes are saved locally first for zero-latency. If the server
              fails, values will revert automatically.
            </p>
          </div>

          <div className="pt-4 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg text-sm font-semibold text-slate-300 hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 bg-[#135bec] hover:bg-[#135bec]/90 rounded-lg text-sm font-semibold text-white shadow-lg shadow-[#135bec]/20 flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50"
            >
              {isSubmitting ? (
                <span className="animate-spin material-icons-outlined text-sm">
                  refresh
                </span>
              ) : (
                <span className="material-icons-outlined text-sm">check</span>
              )}
              Update User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserModal;
