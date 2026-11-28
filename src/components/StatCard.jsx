
import { TrendingUp } from "lucide-react";

function StatCard({ title, value, icon: Icon, color, subtitle }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-2">
            {value}
          </h2>
        </div>

        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
          {Icon && <Icon size={23} />}
        </div>
      </div>

      <div className="flex items-center gap-2 mt-4 text-sm">
        <TrendingUp size={16} className="text-emerald-500" />
        <span className="text-slate-500">{subtitle}</span>
      </div>
    </div>
  );
}

export default StatCard;
