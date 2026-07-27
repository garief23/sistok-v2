import { Link, useLocation } from "react-router-dom";

// Same visual language as the original prototype's NavItem
// (active = solid indigo pill, inactive = muted slate text).
export default function NavItem({ to, icon: Icon, label, badge }) {
  const location = useLocation();
  const active = location.pathname === to;

  return (
    <Link
      to={to}
      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition ${
        active
          ? "bg-indigo-600 text-white shadow-md"
          : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
      }`}
    >
      <div className="flex items-center gap-3">
        <Icon size={18} className="shrink-0" />
        <span>{label}</span>
      </div>
      {badge ? (
        <span className="bg-amber-500 text-slate-950 font-bold text-xs px-2 py-0.5 rounded-full">
          {badge}
        </span>
      ) : null}
    </Link>
  );
}
