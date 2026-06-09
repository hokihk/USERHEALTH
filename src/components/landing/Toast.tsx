import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Toast({ message, show, onClose }: { message: string, show: boolean, onClose: () => void }) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-10 right-10 z-50 bg-blue-600 text-white px-6 py-3 rounded-full font-bold shadow-lg"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
