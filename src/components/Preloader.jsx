import React from 'react';
import { motion } from 'framer-motion';
import { PackageSearch } from 'lucide-react';

export const Preloader = () => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-50/80 dark:bg-gray-950/80 backdrop-blur-xl">
      <div className="relative flex items-center justify-center">
        {/* Outer rotating ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: "linear"
          }}
          className="absolute w-24 h-24 rounded-full border-t-2 border-r-2 border-primary-500 opacity-80"
        />
        
        {/* Inner reverse-rotating ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
            ease: "linear"
          }}
          className="absolute w-16 h-16 rounded-full border-b-2 border-l-2 border-emerald-500 opacity-80"
        />
        
        {/* Center pulsing icon */}
        <motion.div
          animate={{ scale: [0.9, 1.1, 0.9], opacity: [0.7, 1, 0.7] }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
            ease: "easeInOut"
          }}
          className="z-10 flex flex-col items-center justify-center bg-white dark:bg-gray-900 rounded-full w-12 h-12 shadow-glass"
        >
          <PackageSearch size={20} className="text-primary-600 dark:text-primary-400" />
        </motion.div>
      </div>
      
      {/* Loading text below */}
      <motion.div
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        className="absolute mt-36 font-semibold text-gray-500 dark:text-gray-400 tracking-widest text-sm uppercase"
      >
        Loading
      </motion.div>
    </div>
  );
};
