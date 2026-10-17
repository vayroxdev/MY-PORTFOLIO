import React from 'react';
import { motion } from 'framer-motion';

interface CinematicPageWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export const CinematicPageWrapper: React.FC<CinematicPageWrapperProps> = ({
  children,
  className = ''
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`w-full min-h-screen bg-[#171715] text-[#F4F0E8] ${className}`}
    >
      {children}
    </motion.div>
  );
};
