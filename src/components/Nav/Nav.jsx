import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import styles from './NavStyle.module.css';
import { fadeInUp, buttonHover } from '../../utils/animations';

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useSmoothScroll();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navBackground = {
    hidden: { 
      opacity: 0,
      backdropFilter: 'blur(0px)',
      WebkitBackdropFilter: 'blur(0px)',
      backgroundColor: 'rgba(15, 23, 42, 0)'
    },
    visible: {
      opacity: 1,
      backdropFilter: isHovered || scrolled ? 'blur(12px)' : 'blur(8px)',
      WebkitBackdropFilter: isHovered || scrolled ? 'blur(12px)' : 'blur(8px)',
      backgroundColor: isHovered || scrolled ? 'rgba(15, 23, 42, 0.8)' : 'rgba(15, 23, 42, 0.4)',
      transition: {
        duration: 0.4,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  };

  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        type: 'spring',
        stiffness: 100,
        damping: 20
      }
    }
  };

  return (
    <motion.nav 
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ''} ${isMenuOpen ? styles.mobileMenuOpen : ''}`}
      initial="hidden"
      animate="visible"
      variants={navVariants}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <motion.div 
        className={styles.navBackground}
        initial="hidden"
        animate={isMenuOpen || scrolled || isHovered ? 'visible' : 'hidden'}
        variants={navBackground}
      />

      <div className={styles.navContent}>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <motion.div 
            className={styles.logoContainer}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
              setIsMenuOpen(false);
            }}
          >
            <div className={styles.logoIcon}>
              <motion.div 
                className={styles.logoCircle}
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              />
            </div>
            <motion.span 
              className={styles.brandName}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              EmoQuira
            </motion.span>
          </motion.div>
        </Link>

        <div className={styles.navLinks}>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Link 
              to="/" 
              className={`${styles.link} ${location.pathname === '/' ? styles.activeLink : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <Link 
              to="/story" 
              className={`${styles.link} ${location.pathname === '/story' ? styles.activeLink : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Our Story
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Link 
              to="/demo" 
              className={`${styles.link} ${location.pathname === '/demo' ? styles.activeLink : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Demo
            </Link>
          </motion.div>
          
<motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <Link 
              to="/docs" 
              className={`${styles.link} ${location.pathname === '/docs' ? styles.activeLink : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Docs
            </Link>
          </motion.div>          
          {location.pathname === '/' && (
            <>
              {['features', 'emotion', 'interactions', 'revolution', 'demo'].map((item, index) => (
                <motion.a 
                  key={item}
                  href={`#${item}`} 
                  className={styles.link}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + (index * 0.05) }}
                  onClick={() => window.innerWidth < 768 && setIsMenuOpen(false)}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </motion.a>
              ))}
            </>
          )}
        </div>

        {location.pathname === '/' ? (
          <motion.button 
            className={styles.contactBtn}
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            whileHover={buttonHover}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              window.location.href = '#contact';
              setIsMenuOpen(false);
            }}
          >
            Contact
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Link 
              to="/#contact" 
              className={styles.contactBtn}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </motion.div>
        )}
      </div>

      <button 
        className={styles.mobileMenuButton}
        onClick={toggleMenu}
        aria-label="Toggle menu"
        aria-expanded={isMenuOpen}
      >
        <div className={`${styles.hamburger} ${isMenuOpen ? styles.open : ''}`}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </button>
    </motion.nav>
  );
};

export default Nav;