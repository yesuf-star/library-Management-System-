
import { useEffect } from "react";

interface ToastProps {
  message: string;
  type: "success" | "error" | "warning";
  onClose: () => void;
}

function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const styles = {
    success: {
      container: "bg-green-50 border-green-500 text-green-800",
      icon: "✓",
      iconStyle: "bg-green-100 text-green-700",
    },
    error: {
      container: "bg-red-50 border-red-500 text-red-800",
      icon: "!",
      iconStyle: "bg-red-100 text-red-700",
    },
    warning: {
      container: "bg-yellow-50 border-yellow-500 text-yellow-800",
      icon: "!",
      iconStyle: "bg-yellow-100 text-yellow-700",
    },
  };

  const currentStyle = styles[type];

  return (
    <div className="fixed top-5 right-5 z-50 w-[calc(100%-2.5rem)] max-w-sm animate-[slideIn_0.3s_ease-out]">
      <div
        className={`flex items-center gap-3 rounded-lg border-l-4 p-4 shadow-lg ${currentStyle.container}`}
      >
        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-bold ${currentStyle.iconStyle}`}
        >
          {currentStyle.icon}
        </div>

        <p className="flex-1 text-sm font-medium">{message}</p>

        <button
          onClick={onClose}
          className="text-lg opacity-60 hover:opacity-100"
          aria-label="Close notification"
        >
          ×
        </button>
      </div>
    </div>
  );
}

export default Toast;
