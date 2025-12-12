import React from 'react';
import { motion } from 'framer-motion';
import styles from './HeaderStyle.module.css';
import img from './img.png';

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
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

const Header = () => {
  return (
    <motion.header 
      className={styles.headerSection}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className={styles.container}>
        {/* Left Content */}
        <motion.div 
          className={styles.contentWrapper}
          variants={containerVariants}
        >
          <motion.h1 className={styles.title} variants={itemVariants}>
            <motion.span variants={itemVariants}>Real-Time</motion.span>
            <motion.span variants={itemVariants}>Speech Emotion</motion.span>
            <motion.span variants={itemVariants}>Detection</motion.span>
          </motion.h1>
          
          <motion.p className={styles.subtitle} variants={itemVariants}>
            Fine-tuned Hubert + LoRA | 6 Emotions: Angry, Fearful, <br />
            Happy, Sad, Neutral, Disgust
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
              href="#features"
              className={`${styles.btn} ${styles.btnSecondary}`}
              variants={itemVariants}
              whileHover={buttonVariants.hover}
              whileTap={buttonVariants.tap}
            >
              Learn More
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div 
          className={styles.imageWrapper}
          initial={{ opacity: 0, x: 50 }}
          animate={{ 
            opacity: 1, 
            x: 0,
            transition: { 
              delay: 0.5,
              type: 'spring',
              stiffness: 60,
              damping: 10
            }
          }}
        >
          <motion.img 
            src={img} 
            alt="Speech Emotion Recognition" 
            className={styles.heroImage}
            whileHover={{
              y: -10,
              transition: { 
                yoyo: Infinity,
                duration: 2,
                ease: "easeInOut"
              }
            }}
          />
          {/* Optional: Glow effect behind the head */}
          <div className={styles.glowEffect}></div>
        </motion.div>

      </div>
    </motion.header>
  );
};

export default Header;