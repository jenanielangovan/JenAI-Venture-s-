"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, AlertTriangle, Info, X } from "lucide-react";
import { useStore, Notification } from "@/store/useStore";

export function ToastContainer() {
  const { notifications } = useStore();
  const [activeToasts, setActiveToasts] = useState<Notification[]>([]);

  // Listen to incoming notifications and show them as temporary toasts
  useEffect(() => {
    if (notifications.length > 0) {
      const latest = notifications[0];
      // Check if it's already shown to avoid duplicate toasts on initial load
      const isAlreadyActive = activeToasts.some((t) => t.id === latest.id);
      
      // If it's a recent notification (created within 3 seconds, or just now)
      if (!isAlreadyActive && (latest.id.startsWith("app-notif") || latest.id === "welcome-notif")) {
        setActiveToasts((prev) => [latest, ...prev].slice(0, 3)); // Max 3 toasts at a time

        // Auto-remove after 4 seconds
        const timer = setTimeout(() => {
          setActiveToasts((prev) => prev.filter((t) => t.id !== latest.id));
        }, 4000);

        return () => clearTimeout(timer);
      }
    }
  }, [notifications, activeToasts]);

  const removeToast = (id: string) => {
    setActiveToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full">
      <AnimatePresence>
        {activeToasts.map((toast) => {
          const isSuccess = toast.type === "success";
          const isWarning = toast.type === "warning" || toast.type === "approval";
          
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="pointer-events-auto flex items-start gap-3 rounded-lg border border-white/10 bg-[#0c0c0f] p-4 shadow-2xl backdrop-blur-md"
            >
              <div className="mt-0.5">
                {isSuccess ? (
                  <CheckCircle className="h-5 w-5 text-green-400" />
                ) : isWarning ? (
                  <AlertTriangle className="h-5 w-5 text-amber-400" />
                ) : (
                  <Info className="h-5 w-5 text-blue-400" />
                )}
              </div>

              <div className="flex-1">
                <h4 className="text-sm font-medium text-white">{toast.title}</h4>
                <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">{toast.description}</p>
              </div>

              <button
                onClick={() => removeToast(toast.id)}
                className="text-neutral-500 hover:text-white transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
