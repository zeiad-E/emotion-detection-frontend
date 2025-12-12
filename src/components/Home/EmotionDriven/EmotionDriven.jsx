import React from 'react';
import { motion } from 'framer-motion';
import styles from './EmotionDrivenStyle.module.css';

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
      stiffness: 100,
      damping: 12
    }
  }
};

const buttonVariants = {
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.2,
      yoyo: Infinity
    }
  },
  tap: {
    scale: 0.95
  }
};

const EmotionDriven = () => {
  return (
    <motion.section 
      className={styles.sectionContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={containerVariants}
    >
      <div className={styles.contentWrapper}>
        {/* Left Side: Text Content */}
        <motion.div 
          className={styles.textContent}
          variants={containerVariants}
        >
          <motion.span className={styles.label} variants={itemVariants}>
            Explore the Future
          </motion.span>
          
          <motion.h2 className={styles.title} variants={itemVariants}>
            Emotion-Driven<br />
            Interactions
          </motion.h2>
          
          <motion.p className={styles.description} variants={itemVariants}>
            Discover how our Speech Emotion Recognition AI can transform your business, enabling you to deliver personalized, empathetic interactions that cater to the emotional needs of your customers.
          </motion.p>
          
          <motion.div 
            className={styles.buttonGroup}
            variants={containerVariants}
          >
            <motion.a 
              href="/demo"
              className={`${styles.btn} ${styles.btnPrimary}`}
              variants={itemVariants}
              whileHover={buttonVariants.hover}
              whileTap={buttonVariants.tap}
            >
              Get Started
            </motion.a>
            <motion.a 
              href="/methodology"
              className={`${styles.btn} ${styles.btnSecondary}`}
              variants={itemVariants}
              whileHover={buttonVariants.hover}
              whileTap={buttonVariants.tap}
            >
              Learn More
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default EmotionDriven;