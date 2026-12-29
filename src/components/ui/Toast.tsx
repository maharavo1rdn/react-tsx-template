import { CheckCircle, AlertCircle, X } from "lucide-react";

interface ToastProps {
  isOpen: boolean;
  message: string;
  type?: "success" | "error";
  onClose: () => void;
}

const Toast = ({
  isOpen,
  message,
  type = "success",
  onClose,
}: ToastProps) => {
  if (!isOpen) {
    return null;
  }

  const isSuccess = type === "success";

  return (
    <div className="fixed right-5 top-5 z-[100]">
      <div className="flex min-w-[320px] max-w-md items-start gap-3 rounded-xl border border-slate-200 bg-surface px-4 py-3 shadow-xl">
        <div
          className={`mt-0.5 ${isSuccess ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
            }`}
        >
          {isSuccess ? (
            <CheckCircle size={20} />
          ) : (
            <AlertCircle size={20} />
          )}
        </div>

        <p className="flex-1 text-sm font-medium text-slate-700">
          {message}
        </p>

        <button
          type="button"
          onClick={onClose}
          className="text-slate-400 hover:text-slate-600"
        >
          <X size={17} />
        </button>
      </div>
    </div>
  );
};

export default Toast;
