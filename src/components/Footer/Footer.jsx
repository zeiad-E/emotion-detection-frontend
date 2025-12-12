import React from 'react';
import styles from './FooterStyle.module.css';
import { Github, Linkedin, Mail, Code, Brain, Database } from 'lucide-react';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerSection}>
          <h3 className={styles.footerTitle}>EmoQuira</h3>
          <p className={styles.footerDescription}>
            Advanced Speech Emotion Recognition powered by transformer models and fine-tuned with LoRA for accurate emotion detection.
          </p>
          <div className={styles.socialIcons}>
            <a href="https://github.com/zeiad-E" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/zeiad-emad/" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>
              <Linkedin size={20} />
            </a>
            <a href="zeiad.abdlekhalik@gmail.com" className={styles.socialIcon}>
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className={styles.footerSection}>
          <h4 className={styles.sectionTitle}>Quick Links</h4>
          <ul className={styles.footerLinks}>
            <li><a href="/">Home</a></li>
            <li><a href="/story">Our Story</a></li>
            <li><a href="/demo">Demo</a></li>
            <li><a href="/docs">Documentation</a></li>
            <li><a href="/team">Our Team</a></li>
          </ul>
        </div>

        <div className={styles.footerSection}>
          <h4 className={styles.sectionTitle}>Tech Stack</h4>
          <ul className={styles.techStack}>
            <li><Code size={16} /> React.js</li>
            <li><Brain size={16} /> PyTorch & Transformers</li>
            <li><Database size={16} /> Flask & Vercel</li>
          </ul>
        </div>

        <div className={styles.footerSection}>
          <h4 className={styles.sectionTitle}>Contact Us</h4>
          <p className={styles.contactInfo}>
            Faculty of Engineering Major : Computer and Communication Engineering <br />
            Alexandria University<br />
            Alex, Egypt
          </p>
          <p className={styles.contactEmail}>
            <a href="zeiad.abdelkhalik@gmail.com">zeiad.abdelkhalik@gmail.com</a>
          </p>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <div className={styles.copyright}>
          &copy; {new Date().getFullYear()} EmoQuira. All rights reserved.
        </div>
        <div className={styles.credits}>
          Built with ❤️ by EmoQuira Team
        </div>
      </div>
    </footer>
  );
};

export default Footer;
