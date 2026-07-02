import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info, X } from 'lucide-react';
import { useToastStore } from '../../store/useToastStore';

export default function ToastContainer() {
  const { toasts, dismiss } = useToastStore();

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 w-[min(380px,calc(100vw-3rem))]">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.3 }}
            className="bg-[#171310] text-[#F3E9D8] px-4 py-3 flex items-center gap-3 shadow-xl border border-[#C6A15B]/30"
          >
            {toast.type === 'success' ? (
              <Check size={16} className="text-[#C6A15B] shrink-0" />
            ) : (
              <Info size={16} className="text-[#C6A15B] shrink-0" />
            )}
            <p className="text-sm flex-1">{toast.message}</p>
            <button onClick={() => dismiss(toast.id)} aria-label="Fermer la notification">
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
