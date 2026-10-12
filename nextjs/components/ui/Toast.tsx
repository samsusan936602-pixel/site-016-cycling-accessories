'use client';

import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, XCircle, Info } from 'lucide-react';

type ToastType = 'success' | 'error' | 'info';
interface Toast { id: number; message: string; type: ToastType; }
const ToastContext = createContext<{ notify: (message: string, type?: ToastType) => void }>({ notify: () => {} });

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());
  const reduce = useReducedMotion();
  useEffect(() => { const activeTimers = timers.current; return () => activeTimers.forEach(clearTimeout); }, []);
  const notify = useCallback((message: string, type: ToastType = 'success') => {
    const id = Date.now() + Math.random();
    setToasts(previous => [...previous.slice(-1), { id, message, type }]);
    const timer = setTimeout(() => { setToasts(previous => previous.filter(toast => toast.id !== id)); timers.current.delete(timer); }, 4000);
    timers.current.add(timer);
  }, []);
  return <ToastContext.Provider value={{ notify }}>{children}<div className="toast-stack" role="status" aria-live="polite" aria-atomic="false"><AnimatePresence>{toasts.map(toast => <motion.div key={toast.id} initial={reduce ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.2, ease: [0.32, 0.72, 0, 1] }} className="toast-message glass-dark">{toast.type === 'error' ? <XCircle size={18} /> : toast.type === 'info' ? <Info size={18} /> : <Check size={18} />}<span>{toast.message}</span></motion.div>)}</AnimatePresence></div></ToastContext.Provider>;
}

export function useToast() { return useContext(ToastContext); }
