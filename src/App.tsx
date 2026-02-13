import React, { useEffect, useState } from "react";
import { useUserStore } from "./store/useUserStore";
import { generateMockUsers } from "./utils/dataGenerator";
import { useDebounce } from "./hooks/useDebounce";
import UserTable from "./components/UserTable";

const App: React.FC = () => {
  const {
    setUsers,
    isLoading,
    filters,
    setFilters,
    error,
    countries,
    simulateFailure,
    toggleSimulateFailure,
  } = useUserStore();

  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 300);

  useEffect(() => {
    const initData = async () => {
      const mockUsers = generateMockUsers(10482);
      setUsers(mockUsers);
    };
    initData();
  }, [setUsers]);

  useEffect(() => {
    setFilters({ search: debouncedSearch });
  }, [debouncedSearch, setFilters]);

  if (isLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#101622] text-white">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#135bec] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm font-medium animate-pulse">
            Ma'lumotlar yuklanmoqda...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden font-display">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 bg-[#101622]/50 hidden lg:flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-[#135bec] rounded-lg flex items-center justify-center">
            <span className="material-icons-outlined text-white text-xl">
              admin_panel_settings
            </span>
          </div>
          <span className="font-bold text-xl tracking-tight">NexusAdmin</span>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#135bec]/10 text-[#135bec] font-medium">
            <span className="material-icons-outlined text-lg">people</span>
            <span>Users</span>
          </div>
          {["Analytics", "Logs", "Settings"].map((item, idx) => (
            <div
              key={item}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-800 transition-colors cursor-not-allowed opacity-50"
            >
              <span className="material-icons-outlined text-lg">
                {["insights", "history", "settings"][idx]}
              </span>
              <span>{item}</span>
            </div>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <div className="p-4 bg-slate-900 border border-[#135bec]/20 rounded-xl">
            <p className="text-[10px] font-bold text-[#135bec] uppercase tracking-widest mb-2">
              Simulation
            </p>
            <label className="flex items-center justify-between cursor-pointer group">
              <span className="text-[11px] text-slate-400 group-hover:text-slate-200 transition-colors">
                Enable errors
              </span>
              <div
                onClick={toggleSimulateFailure}
                className={`w-8 h-4 rounded-full relative transition-colors ${simulateFailure ? "bg-[#135bec]" : "bg-slate-700"}`}
              >
                <div
                  className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${simulateFailure ? "left-4.5" : "left-0.5"}`}
                ></div>
              </div>
            </label>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#f6f6f8] overflow-hidden">
        <header className="h-16 border-b border-slate-800 bg-[#101622] backdrop-blur-md flex items-center justify-between px-6 z-10 shrink-0">
          <div className="flex-1 max-w-xl relative">
            <span className="material-icons-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
              search
            </span>
            <input
              className="w-full bg-slate-900 border-none rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-[#135bec] text-sm transition-all"
              placeholder="Search (Name, Email, ID)..."
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-3 ml-4">
            {/* Status Filter */}
            <select
              className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-[#135bec] outline-none"
              value={filters.status}
              onChange={(e) => setFilters({ status: e.target.value as any })}
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Inactive">Inactive</option>
              <option value="Banned">Banned</option>
            </select>

            {/* Country Filter */}
            <select
              className="hidden md:block bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-[#135bec] outline-none max-w-[150px]"
              value={filters.country}
              onChange={(e) => setFilters({ country: e.target.value })}
            >
              <option value="All">All Countries</option>
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </header>

        <div className="flex-1 overflow-hidden flex flex-col p-6 bg-[#101622]">
          <div className="mb-4 shrink-0 flex items-end justify-between">
            <div>
              <h1 className="text-xl font-bold">User Directory</h1>
              <p className="text-xs text-slate-500">
                Total: 10,482 users virtualized
              </p>
            </div>
            {simulateFailure && (
              <div className="px-2 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-bold rounded animate-pulse">
                FAILURE SIMULATION ACTIVE
              </div>
            )}
          </div>

          <UserTable />
        </div>
      </main>

      {/* Rollback Alert */}
      {error && (
        <div className="fixed bottom-6 right-6 z-[100] animate-in slide-in-from-right-10">
          <div className="bg-red-600 text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-3">
            <span className="material-icons-outlined">warning</span>
            <span className="text-sm font-medium">{error}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
