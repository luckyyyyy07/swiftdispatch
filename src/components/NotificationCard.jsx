
import {
  Package,
  Truck,
  CheckCircle,
  MapPin,
  Bell,
} from "lucide-react";

const icons = {
  booking: Package,
  pickup: Truck,
  transit: MapPin,
  delivered: CheckCircle,
  default: Bell,
};

function NotificationCard({
  title,
  message,
  time,
  type = "default",
  isRead = false,
  onMarkRead,
}) {
  const Icon = icons[type] || icons.default;

  return (
    <div
      className={`flex items-start gap-4 p-4 sm:p-5 rounded-2xl border transition-colors ${
        isRead
          ? "bg-white border-slate-100"
          : "bg-blue-50/50 border-blue-100"
      }`}
    >
      <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
        <Icon size={21} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-semibold text-sm text-slate-900">
            {title}
          </h3>

          {!isRead && (
            <span className="w-2 h-2 rounded-full bg-blue-600" />
          )}
        </div>

        <p className="text-sm text-slate-600 mt-1 break-words">
          {message}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
          <span className="text-xs text-slate-400">{time}</span>

          {!isRead && (
            <button
              onClick={onMarkRead}
              className="text-xs font-semibold text-blue-600 hover:text-blue-800"
            >
              Mark as read
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default NotificationCard;