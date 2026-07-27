import { useState } from "react";
import { Bell } from "lucide-react";
import useFetch from "../hooks/useFetch.js";
import notificationService from "../services/notificationService.js";
import { formatDate } from "../utils/formatCurrency.js";

// Small bell + dropdown, backed by the /notifications endpoint
// (low-stock alerts, new transactions, etc. created server-side).
export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const { data: notifications, refetch } = useFetch(() => notificationService.getAll(), []);
  const unreadCount = notifications?.filter((n) => !n.isRead).length || 0;

  const handleMarkAllRead = async () => {
    await notificationService.markAllRead();
    refetch();
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
      >
        <Bell size={16} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 z-20 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800">
            <span className="font-semibold text-sm text-slate-800 dark:text-white">Notifikasi</span>
            <button onClick={handleMarkAllRead} className="text-xs text-indigo-600 hover:underline">
              Tandai semua dibaca
            </button>
          </div>
          <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
            {!notifications || notifications.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-6">Belum ada notifikasi.</p>
            ) : (
              notifications.map((n) => (
                <div key={n.id} className={`px-4 py-3 text-xs ${!n.isRead ? "bg-indigo-50/60 dark:bg-indigo-500/10" : ""}`}>
                  <p className="font-medium text-slate-700 dark:text-slate-200">{n.title}</p>
                  <p className="text-slate-500 dark:text-slate-400 mt-0.5">{n.message}</p>
                  <p className="text-slate-400 mt-1">{formatDate(n.createdAt)}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
