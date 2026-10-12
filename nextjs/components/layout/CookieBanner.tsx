'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { Lock } from 'lucide-react';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const consent = localStorage.getItem('apex-cookie-consent');
    if (!consent) setVisible(true);
  }, []);

  const handleAccept = () => {
    localStorage.setItem('apex-cookie-consent', 'necessary-only');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={reduce ? false : { y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.25, ease: [0.32, 0.72, 0, 1] }}
          className="cookie-notice glass-dark"
          role="region"
          aria-label="Cookie information"
        >
          <div className="flex items-start gap-4">
            <div className="flex items-center gap-3 flex-1">
              <Lock className="w-4 h-4 flex-shrink-0" />
              <p className="text-xs leading-relaxed">
                Necessary cookies keep your cart working. No tracking or analytics. <Link href="/cookie-policy" className="underline underline-offset-2">Cookie policy</Link>
              </p>
            </div>
            <button onClick={handleAccept} className="btn-brand shrink-0 whitespace-nowrap">
              Got it
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
