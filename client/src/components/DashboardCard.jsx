import { motion } from "framer-motion";

// Equivalent of the prototype's StatCard, renamed to DashboardCard
// per the requested component list. Same white card + colored icon chip.
export default function DashboardCard({ icon: Icon, title, value, color }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="bg-white dark:bg-slate-900 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center gap-4"
    >
      <div className={`p-4 rounded-xl text-white ${color} shadow-md`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{title}</p>
        <p className="text-xl font-extrabold text-slate-800 dark:text-white mt-0.5">{value}</p>
      </div>
    </motion.div>
  );
}
