import React, { useMemo, useCallback, useState, memo } from "react";
import type { User, SortKey } from "../types";
import { useUserStore } from "../store/useUserStore";
import UserRow from "./UserRow";
import UserModal from "./UserModal";

const ITEMS_PER_PAGE = 50;

const MemoizedUserRow = memo(UserRow);

const UserTable: React.FC = () => {
  const { users, filters, sort, setSort } = useUserStore();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [page, setPage] = useState(1);

  const processedUsers = useMemo(() => {
    console.time("Processing users");
    let filtered = users.filter((u) => {
      const matchesSearch =
        u.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        u.email.toLowerCase().includes(filters.search.toLowerCase()) ||
        u.id.includes(filters.search);

      const matchesStatus =
        filters.status === "All" || u.status === filters.status;
      const matchesCountry =
        filters.country === "All" || u.country === filters.country;

      return matchesSearch && matchesStatus && matchesCountry;
    });

    const sorted = filtered.sort((a, b) => {
      const aVal = a[sort.key];
      const bVal = b[sort.key];

      if (typeof aVal === "string" && typeof bVal === "string") {
        return sort.direction === "asc"
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sort.direction === "asc" ? aVal - bVal : bVal - aVal;
      }

      return 0;
    });

    console.timeEnd("Processing users");
    return sorted;
  }, [users, filters, sort]);

  React.useEffect(() => {
    setPage(1);
  }, [filters, sort]);

  const paginatedUsers = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    return processedUsers.slice(start, end);
  }, [processedUsers, page]);

  const totalPages = Math.ceil(processedUsers.length / ITEMS_PER_PAGE);

  const handleRowClick = useCallback((user: User) => {
    setSelectedUser(user);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedUser(null);
  }, []);

  const handleSort = useCallback(
    (key: SortKey) => {
      setSort(key);
    },
    [setSort],
  );

  if (processedUsers.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-12 bg-slate-900 rounded-xl border border-slate-800">
        <span className="material-icons-outlined text-6xl text-slate-700 mb-4">
          person_search
        </span>
        <h3 className="text-xl font-bold">No Users Found</h3>
        <p className="text-slate-500 text-sm mt-2">
          Try adjusting your filters or search term.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-slate-900 rounded-xl border border-slate-800 flex flex-col shadow-sm overflow-hidden">
      {/* Sticky Table Header */}
      <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-slate-800/50 border-b border-slate-800 text-xs font-semibold text-slate-500 uppercase tracking-wider sticky top-0 z-10">
        <div
          className="col-span-1 flex items-center gap-2 cursor-pointer hover:text-[#135bec] transition-colors"
          onClick={() => handleSort("id")}
        >
          ID{" "}
          <span className="material-icons-outlined text-sm">
            {sort.key === "id"
              ? sort.direction === "asc"
                ? "arrow_upward"
                : "arrow_downward"
              : "unfold_more"}
          </span>
        </div>
        <div
          className="col-span-4 flex items-center gap-2 cursor-pointer hover:text-[#135bec] transition-colors"
          onClick={() => handleSort("name")}
        >
          User{" "}
          <span className="material-icons-outlined text-sm">
            {sort.key === "name"
              ? sort.direction === "asc"
                ? "arrow_upward"
                : "arrow_downward"
              : "unfold_more"}
          </span>
        </div>
        <div
          className="col-span-3 flex items-center gap-2 cursor-pointer hover:text-[#135bec] transition-colors"
          onClick={() => handleSort("email")}
        >
          Email{" "}
          <span className="material-icons-outlined text-sm">
            {sort.key === "email"
              ? sort.direction === "asc"
                ? "arrow_upward"
                : "arrow_downward"
              : "unfold_more"}
          </span>
        </div>
        <div
          className="col-span-1 flex items-center justify-center gap-2 cursor-pointer hover:text-[#135bec] transition-colors"
          onClick={() => handleSort("age")}
        >
          Age{" "}
          <span className="material-icons-outlined text-sm">
            {sort.key === "age"
              ? sort.direction === "asc"
                ? "arrow_upward"
                : "arrow_downward"
              : "unfold_more"}
          </span>
        </div>
        <div className="col-span-2 flex items-center gap-2">Status</div>
        <div className="col-span-1 text-right">Actions</div>
      </div>

      {/* Table Body - Regular Scrollable List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {paginatedUsers.map((user) => (
          <div
            key={user.id}
            className="h-14 hover:hover:bg-slate-800/40 border-b border-slate-800/60 transition-colors"
          >
            <MemoizedUserRow
              user={user}
              style={{ height: 56 }}
              onClick={handleRowClick}
            />
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="border-t border-slate-800 px-6 py-3 flex items-center justify-between bg-slate-800/50 shrink-0">
        <div className="text-xs text-slate-500">
          Showing{" "}
          <span className="font-semibold text-slate-300">
            {Math.min((page - 1) * ITEMS_PER_PAGE + 1, processedUsers.length)}
          </span>{" "}
          to{" "}
          <span className="font-semibold text-slate-300">
            {Math.min(page * ITEMS_PER_PAGE, processedUsers.length)}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-slate-300">
            {processedUsers.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-2 rounded hover:hover:bg-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="Previous page"
          >
            <span className="material-icons-outlined text-lg">
              chevron_left
            </span>
          </button>

          {/* Page numbers */}
          <div className="flex items-center gap-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pageNum = i + 1;
              return (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors ${
                    page === pageNum
                      ? "bg-[#135bec] text-white shadow-lg shadow-[#135bec]/20"
                      : "hover:hover:bg-slate-900 text-slate-400"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
            {totalPages > 5 && (
              <>
                <span className="px-1 text-slate-400">...</span>
                <button
                  onClick={() => setPage(totalPages)}
                  className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors ${
                    page === totalPages
                      ? "bg-[#135bec] text-white shadow-lg shadow-[#135bec]/20"
                      : "hover:hover:bg-slate-900 text-slate-400"
                  }`}
                >
                  {totalPages}
                </button>
              </>
            )}
          </div>

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="p-2 rounded hover:hover:bg-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="Next page"
          >
            <span className="material-icons-outlined text-lg">
              chevron_right
            </span>
          </button>
        </div>
      </div>

      {selectedUser && (
        <UserModal user={selectedUser} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default UserTable;
