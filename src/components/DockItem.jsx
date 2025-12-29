"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

function DockItem({ children, className = "", onClick, itemSize = 50 }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      style={{
        width: itemSize,
        height: itemSize,
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center rounded-full border-accent-blue border-3 shadow-md ${className} cursor-pointer transition-opacity hover:opacity-100 opacity-70`}
      tabIndex={0}
      role="button"
      aria-haspopup="true"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Pass isHovered to children */}
      {typeof children === "function" ? children(isHovered) : children}
    </motion.div>
  );
}

function DockLabel({ children, className = "", isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: -10 }}
          exit={{ opacity: 0, y: 0 }}
          transition={{ duration: 0.2 }}
          className={`${className} absolute -top-4 left-15 -translate-x-1/2 w-fit whitespace-pre rounded-md bg-background-darker/90 border border-primary-cyan/30 px-2 py-0.5 text-xs text-white`}
          role="tooltip"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DockIcon({ children, className = "" }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      {children}
    </div>
  );
}

export default function Dock({ items, className = "", itemSize = 50 }) {
  return (
    <div className="flex items-center justify-center gap-4 px-4 py-2">
      {items.map((item, index) => (
        <DockItem
          key={index}
          onClick={item.onClick}
          className={item.className}
          itemSize={itemSize}
        >
          {(isHovered) => (
            <>
              <DockIcon>{item.icon}</DockIcon>
              <DockLabel isVisible={isHovered}>{item.label}</DockLabel>
            </>
          )}
        </DockItem>
      ))}
    </div>
  );
}
