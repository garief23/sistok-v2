import toast from "react-hot-toast";
import { CheckCircle2, XCircle, AlertTriangle } from "lucide-react";

// Thin wrapper around react-hot-toast so the rest of the app can call
// showToast(message, type) exactly like the original prototype did,
// instead of importing react-hot-toast directly everywhere.
export function showToast(message, type = "success") {
  const icons = {
    success: <CheckCircle2 size={18} />,
    error: <XCircle size={18} />,
    warning: <AlertTriangle size={18} />,
  };
  const colors = {
    success: "#059669",
    error: "#dc2626",
    warning: "#d97706",
  };

  toast(message, {
    icon: icons[type] || icons.success,
    style: {
      background: colors[type] || colors.success,
      color: "#fff",
      fontWeight: 500,
    },
  });
}

export default showToast;
