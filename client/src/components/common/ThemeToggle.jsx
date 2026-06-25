/**
 * Theme Toggle Button — Dark/Light mode
 */

import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../../redux/slices/themeSlice';
import { motion } from 'framer-motion';
import { FiSun, FiMoon } from 'react-icons/fi';

const ThemeToggle = ({ className = '' }) => {
  const dispatch = useDispatch();
  const { mode } = useSelector((state) => state.theme);

  return (
    <motion.button
      onClick={() => dispatch(toggleTheme())}
      className={`relative p-2.5 rounded-full bg-gray-100 dark:bg-dark-50 
        hover:bg-gray-200 dark:hover:bg-dark-100 transition-colors duration-300 ${className}`}
      whileTap={{ scale: 0.9 }}
      aria-label={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}
      title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}
    >
      <motion.div
        initial={false}
        animate={{ rotate: mode === 'dark' ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {mode === 'light' ? (
          <FiMoon className="w-4 h-4 text-primary-500" />
        ) : (
          <FiSun className="w-4 h-4 text-yellow-400" />
        )}
      </motion.div>
    </motion.button>
  );
};

export default ThemeToggle;
