/**
 * CaratCraft Framer Motion Page Transition Wrapper
 * Provides smooth fade and slide transition effects on route changes.
 */

import * as React from "react";
import { motion } from "framer-motion";
import { useLocation } from "react-router";

export interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children, className = "" }) => {
  const location = useLocation();

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{
        duration: 0.35,
        ease: [0.16, 1, 0.3, 1], // luxury custom cubic-bezier curve
      }}
      className={`flex-1 flex flex-col w-full ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
