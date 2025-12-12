import React from 'react';
import { motion } from 'framer-motion';
import styles from './FeaturesStyle.module.css';

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 15
    }
  },
  hover: {
    y: -5,
    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
    transition: { duration: 0.2 }
  }
};

const iconVariants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100
    }
  },
  hover: {
    scale: 1.1,
    transition: { duration: 0.2 }
  }
};

const Features = () => {
  return (
    <motion.section 
      id="features"
      className={styles.container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
    >
      {/* 1. White Intro Banner */}
      <motion.div 
        className={styles.introBanner}
        variants={containerVariants}
      >
        <motion.div 
          className={styles.bannerContent}
          variants={itemVariants}
        >
          <motion.h2 className={styles.bannerTitle} variants={itemVariants}>
            <motion.span variants={itemVariants}>Introducing Our</motion.span>
            <motion.span variants={itemVariants}>AI-Powered Voice Analyzer</motion.span>
          </motion.h2>
          <motion.p className={styles.bannerSubtitle} variants={itemVariants}>
            Accurately detect emotions in real-time with our advanced deep learning model, achieving 90% accuracy on diverse datasets.
          </motion.p>
        </motion.div>
      </motion.div>

      {/* 2. Dark Features Grid */}
      <motion.div 
        className={styles.featuresGridSection}
        variants={containerVariants}
      >
        <motion.div 
          className={styles.gridContainer}
          variants={containerVariants}
        >
          {/* Feature 1 */}
          <motion.div 
            className={styles.featureCard}
            variants={itemVariants}
            whileHover="hover"
          >
            <motion.div 
              className={`${styles.iconWrapper} ${styles.gradientBlue}`}
              variants={iconVariants}
            >
              <motion.div 
                className={styles.iconInner}
                whileHover={{ rotate: 10 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {/* CPU / Chip Icon */}
                <motion.svg 
                  width="32" 
                  height="32" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  variants={iconVariants}
                >
                  <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
                  <rect x="9" y="9" width="6" height="6"></rect>
                  <line x1="9" y1="1" x2="9" y2="4"></line>
                  <line x1="15" y1="1" x2="15" y2="4"></line>
                  <line x1="9" y1="20" x2="9" y2="23"></line>
                  <line x1="15" y1="20" x2="15" y2="23"></line>
                  <line x1="20" y1="9" x2="23" y2="9"></line>
                  <line x1="20" y1="14" x2="23" y2="14"></line>
                  <line x1="1" y1="9" x2="4" y2="9"></line>
                  <line x1="1" y1="14" x2="4" y2="14"></line>
                </motion.svg>
              </motion.div>
            </motion.div>
            <motion.h3 className={styles.cardTitle} variants={itemVariants}>
              Our Powerful Model
            </motion.h3>
            <motion.p className={styles.cardText} variants={itemVariants}>
              Leveraging Hubert with LoRA fine-tuning, our system processes voice inputs in under 5 seconds for precise emotion recognition.
            </motion.p>
          </motion.div>

          {/* Feature 2 */}
          <motion.div 
            className={styles.featureCard}
            variants={itemVariants}
            whileHover="hover"
          >
            <motion.div 
              className={`${styles.iconWrapper} ${styles.gradientPurple}`}
              variants={iconVariants}
            >
              <motion.div 
                className={styles.iconInner}
                whileHover={{ rotate: 10 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {/* Search / Lens Icon */}
                <motion.svg 
                  width="32" 
                  height="32" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  variants={iconVariants}
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </motion.svg>
              </motion.div>
            </motion.div>
            <motion.h3 className={styles.cardTitle} variants={itemVariants}>
              Seamless Integration
            </motion.h3>
            <motion.p className={styles.cardText} variants={itemVariants}>
              Integrate our Speech Emotion Recognition solution effortlessly into your apps and workflows, enabling smarter, empathetic interactions.
            </motion.p>
          </motion.div>

          {/* Feature 3 */}
          <motion.div 
            className={styles.featureCard}
            variants={itemVariants}
            whileHover="hover"
          >
            <motion.div 
              className={`${styles.iconWrapper} ${styles.gradientCyan}`}
              variants={iconVariants}
            >
              <motion.div 
                className={styles.iconInner}
                whileHover={{ rotate: 10 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {/* Smile Face Icon */}
                <motion.svg 
                  width="32" 
                  height="32" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  variants={iconVariants}
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                  <line x1="9" y1="9" x2="9.01" y2="9"></line>
                  <line x1="15" y1="9" x2="15.01" y2="9"></line>
                </motion.svg>
              </motion.div>
            </motion.div>
            <motion.h3 className={styles.cardTitle} variants={itemVariants}>
              Expand Your Insights
            </motion.h3>
            <motion.p className={styles.cardText} variants={itemVariants}>
              Unlock new opportunities by incorporating emotion-aware capabilities into your products and services, from chatbots to therapy tools.
            </motion.p>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default Features;