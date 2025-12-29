import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function BurgerMenu({ items, activeIndex, onItemClick }) {
  const [isOpen, setIsOpen] = useState(false);

  // Close menu when clicking outside or on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleItemClick = (index, item) => {
    onItemClick(index, item);
    setIsOpen(false);
  };

  return (
    <>
      {/* Burger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-50 p-2 rounded-lg hover:bg-white/10 transition-colors"
        aria-label="Toggle menu"
        aria-expanded={isOpen}
      >
        <div className="w-6 h-5 flex flex-col justify-between">
          <motion.span
            animate={{
              rotate: isOpen ? 45 : 0,
              y: isOpen ? 8 : 0,
            }}
            transition={{ duration: 0.3 }}
            className="w-full h-0.5 bg-white rounded-full origin-left"
          />
          <motion.span
            animate={{
              opacity: isOpen ? 0 : 1,
              x: isOpen ? -10 : 0,
            }}
            transition={{ duration: 0.3 }}
            className="w-full h-0.5 bg-white rounded-full"
          />
          <motion.span
            animate={{
              rotate: isOpen ? -45 : 0,
              y: isOpen ? -8 : 0,
            }}
            transition={{ duration: 0.3 }}
            className="w-full h-0.5 bg-white rounded-full origin-left"
          />
        </div>
      </button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-64 bg-background-darker border-l border-primary-cyan/20 z-40 shadow-2xl"
            >
              <nav className="flex flex-col h-full pt-20 pb-8 px-6">
                <ul className="flex flex-col gap-2 flex-1">
                  {items.map((item, index) => (
                    <li key={index}>
                      <motion.a
                        href={item.href || '#'}
                        onClick={(e) => {
                          e.preventDefault();
                          handleItemClick(index, item);
                        }}
                        className={`block px-4 py-3 rounded-lg text-lg font-medium transition-all ${
                          activeIndex === index
                            ? 'bg-primary-cyan text-background-dark shadow-lg'
                            : 'text-white hover:bg-white/10 hover:translate-x-1'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {item.label}
                      </motion.a>
                    </li>
                  ))}
                </ul>

                {/* Optional: Add footer content */}
                <div className="pt-4 border-t border-primary-cyan/20">
                  <p className="text-xs text-white/50 text-center">
                    Portfolio © 2025
                  </p>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
