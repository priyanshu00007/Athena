import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onFinish: () => void;
}

export default function LoadingScreen({ onFinish }: LoadingScreenProps) {
  const [phase, setPhase] = useState<'enter' | 'exit'>('enter');

  useEffect(() => {
    const enterTimer = setTimeout(() => setPhase('exit'), 800);
    const exitTimer = setTimeout(() => onFinish(), 1500);
    return () => { clearTimeout(enterTimer); clearTimeout(exitTimer); };
  }, [onFinish]);

  return (
    <AnimatePresence>
      {phase !== 'exit' && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0A0A0F]"
        >
          <motion.div
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.95, 1, 0.95] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-5xl font-black text-white tracking-tight"
          >
            A
          </motion.div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 120 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="h-[2px] bg-white/20 rounded-full mt-8 overflow-hidden"
          >
            <motion.div
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full w-1/2 bg-white rounded-full"
            />
          </motion.div>
          <span className="text-[10px] text-white/30 font-semibold uppercase tracking-[0.3em] mt-6">
            Athena
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
