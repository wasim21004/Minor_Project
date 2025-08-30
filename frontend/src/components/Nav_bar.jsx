import React, { useState, useEffect, useRef } from 'react';
import { Logo } from './Logo';
import { motion, AnimatePresence } from 'framer-motion';

const metalEffect = {
  hidden: { opacity: 0, x: "-100%" },
  visible: { 
    opacity: [0, 1, 1, 0],
    x: ["100%", "100%", "-100%", "-100%"],
    transition: {
      times: [0, 0.2, 0.8, 1],
      duration: 2,
      repeat: Infinity,
      repeatDelay: 1
    }
  }
};

export const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (ev) => {
      setMousePosition({ x: ev.clientX, y: ev.clientY });
    };

    window.addEventListener('mousemove', updateMousePosition);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  return mousePosition;
};

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const mousePosition = useMousePosition();
  const buttonRef = useRef(null);
  const [buttonBounds, setButtonBounds] = useState({ x: 0, y: 0 });

  const calculateMousePosition = (e) => {
    if (buttonRef.current) {
      const bounds = buttonRef.current.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const y = e.clientY - bounds.top;
      setButtonBounds({ x, y });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const navItems = ['Features', 'Demo', 'Pricing', 'FAQ', 'Contact'];

  const cubeVariants = {
    initial: { 
      rotateX: -90,
      opacity: 0,
      y: -20
    },
    animate: { 
      rotateX: 0,
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    exit: {
      rotateX: 90,
      opacity: 0,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-white/90 backdrop-blur-xl shadow-lg py-2' 
          : 'bg-transparent backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center"
          >
            <Logo />
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.div
                key={item}
                onHoverStart={() => setHoveredItem(item)}
                onHoverEnd={() => setHoveredItem(null)}
                className="relative"
              >
                <motion.a
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-700 font-medium py-2 px-3 rounded-lg transition-all duration-200"
                  whileHover={{
                    backgroundColor: "rgba(124, 58, 237, 0.1)",
                    color: "#7C3AED",
                  }}
                >
                  {item}
                </motion.a>
                <AnimatePresence>
                  {hoveredItem === item && (
                    <motion.div
                      variants={cubeVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-purple-600 to-indigo-500"
                    />
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <motion.button
              ref={buttonRef}
              onMouseMove={calculateMousePosition}
              onMouseLeave={() => setButtonBounds({ x: 0, y: 0 })}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 20px -10px rgba(124, 58, 237, 0.5)"
              }}
              whileTap={{ scale: 0.95 }}
              className="relative overflow-hidden px-8 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-500 text-white font-medium group flex items-center justify-center min-w-[140px]"
              onClick={() => window.location.href = 'http://localhost:5174/chat'}
            >
              <motion.span
                className="relative z-10"
                animate={{
                  x: buttonBounds.x ? Math.min(Math.max(buttonBounds.x - 70, -15), 15) : 0,
                  y: buttonBounds.x ? Math.min(Math.max(buttonBounds.y - 15, -8), 8) : 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 250,
                  damping: 20,
                  mass: 0.2
                }}
              >
                Get Started
              </motion.span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-500"
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden relative overflow-hidden rounded-lg p-2 bg-gradient-to-r from-purple-600 to-indigo-500 transition-colors"
            whileTap={{ scale: 0.95 }}
            whileHover={{ boxShadow: "0 0 15px rgba(124, 58, 237, 0.5)" }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent skew-x-12"
              variants={metalEffect}
              initial="hidden"
              animate="visible"
            />
            <motion.div
              animate={mobileMenuOpen ? "open" : "closed"}
              className="w-6 h-5 flex flex-col justify-between relative z-10"
            >
              {[0, 1, 2].map((index) => (
                <motion.span
                  key={index}
                  className="w-full h-0.5 bg-white rounded-full transform origin-left"
                  variants={{
                    open: {
                      rotate: index === 1 ? 45 : index === 2 ? -45 : 0,
                      y: index === 1 ? 0 : index === 2 ? -8 : -4,
                      opacity: index === 0 ? 0 : 1
                    },
                    closed: {
                      rotate: 0,
                      y: 0,
                      opacity: 1
                    }
                  }}
                  transition={{ 
                    duration: 0.2,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </motion.div>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/95 backdrop-blur-xl"
          >
            <div className="px-4 py-2 space-y-1">
              {navItems.map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="block px-4 py-3 text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded-lg transition-all duration-200"
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

