/**
 * Loader Component
 */

import { motion } from 'framer-motion';

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-surface-light dark:bg-dark flex items-center justify-center z-50">
      <motion.div
        className="flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="relative w-16 h-16">
          <motion.div
            className="absolute inset-0 border-2 border-primary-500/30 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute inset-1 border-2 border-t-secondary-500 border-r-transparent border-b-transparent border-l-transparent rounded-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          />
        </div>
        <p className="text-sm font-body text-secondary-500 tracking-widest uppercase">Loading</p>
      </motion.div>
    </div>
  );
};

export default Loader;
