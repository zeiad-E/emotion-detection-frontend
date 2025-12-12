import React from 'react';
import { motion } from 'framer-motion';
import styles from './RevolutionizeStyle.module.css';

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

const Revolutionize = () => {
  return (
    <motion.section 
      className={styles.sectionContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={containerVariants}
    >
      <div className={styles.contentWrapper}>
        {/* Text Content */}
        <motion.div 
          className={styles.textContent}
          variants={containerVariants}
        >
          <motion.h2 className={styles.title} variants={itemVariants}>
            Revolutionize Your <br />
            Customer Experience
          </motion.h2>
          
          <motion.p className={styles.description} variants={itemVariants}>
            Elevate your customer interactions by incorporating our Speech Emotion Recognition AI into your applications and workflows. Gain valuable insights into your customers' emotional states, enabling you to provide tailored responses and personalized content.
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
              Try It Now
            </motion.a>
            <motion.a 
              href="/features"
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

export default Revolutionize;