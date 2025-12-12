import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './StoryStyle.module.css';

// A reusable component for each timeline phase to keep code clean
const TimelinePhase = ({ date, title, children, iconGradient, position }) => {
  // Animation variants for scroll reveal
  const contentVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section className={styles.phaseSection}>
      {/* The "Sticky" Left Side Header */}
      <div className={styles.stickyHeader}>
        <div className={styles.headerContent}>
          <span className={styles.phaseDate}>{date}</span>
          <h2 className={styles.phaseTitle}>{title}</h2>
          {/* Abstract animated icon representing the phase */}
          <div className={`${styles.phaseIconWrapper} ${iconGradient}`}>
            <div className={styles.phaseIconInner}>
               {/* Simple abstract shapes for visuals */}
               {position === 1 && <div className={styles.shapeSpark}></div>}
               {position === 2 && <div className={styles.shapeStruggle}></div>}
               {position === 3 && <div className={styles.shapeTurning}></div>}
               {position === 4 && <div className={styles.shapeBreakthrough}></div>}
            </div>
          </div>
        </div>
      </div>

      {/* The scrolling Right Side Content */}
      <motion.div 
        className={styles.scrollContent}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={contentVariants}
      >
        <div className={styles.textContentCard}>
          {children}
        </div>
      </motion.div>
    </section>
  );
};


const Story = () => {
  const containerRef = useRef(null);
  // Parallax effect for hero background elements
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className={styles.pageContainer} ref={containerRef}>
      
      {/* --- Hero Section --- */}
      <section className={styles.hero}>
        {/* Ambient background glows floating behind */}
        <motion.div style={{ y: yBg }} className={styles.heroBgGlow1}></motion.div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            The Journey Behind <span className={styles.textGradient}>EmoQuira</span>
          </h1>
          <p className={styles.heroSubtitle}>
            From a simple idea to 90% accuracy. Welcome to the story of building an AI that decodes emotions from voice in real-time. Highs, lows, and breakthroughs.
          </p>
        </div>
      </section>

      {/* --- Main Timeline Container --- */}
      <div className={styles.timelineContainer}>

        {/* Phase 1: Spark */}
        <TimelinePhase 
          date="Week 1-2" 
          title="The Spark: Idea & Planning"
          iconGradient={styles.gradientBluePurple}
          position={1}
        >
          <p>
            We started with a simple question: How can voice AI make interactions smarter? After brainstorming, we focused on detecting 6 key emotions (Angry, Fearful, Happy, Sad, Neutral, Disgust).
          </p>
          <p>
            Research led us to the <strong>RAVDESS dataset</strong> – a solid foundation with actor-recorded emotional speech. We dove into preprocessing: normalizing audio, trimming silence, and resampling to 16kHz for consistency. Excitement was high, but the real work was ahead.
          </p>
        </TimelinePhase>

        {/* Phase 2: Struggles */}
        <TimelinePhase 
          date="Week 3-5" 
          title="Early Struggles: Models Fall Short"
          iconGradient={styles.gradientRedPurple} // Warmer gradient for struggle
          position={2}
        >
          <p>
            Our first attempt was a Convolutional Neural Network (CNN) on spectrograms. After training, we hit just <strong>64% accuracy</strong> – disappointing and far from usable. We pivoted to RNNs for better sequence handling, but it barely improved.
          </p>
          <p>
            The models were overfitting, and validation scores stayed low. This phase taught us resilience: Debugging endless epochs, tweaking hyperparameters, and realizing raw models weren't enough for nuanced emotions.
          </p>
        </TimelinePhase>

        {/* Phase 3: Turning Point */}
        <TimelinePhase 
          date="Week 6-8" 
          title="Turning Point: Data Expansion"
          iconGradient={styles.gradientPurpleBlue}
          position={3}
        >
          <p>
            To boost performance, we applied data augmentation pushing accuracy to 70%. It was hard-won progress, but still not ideal. Deep dives revealed the issue: RAVDESS alone wasn't diverse enough.
          </p>
          <p>
            We expanded by merging datasets like <strong>CREMA-D and TESS</strong>, creating a richer 15,000+ sample corpus. This slight bump (to ~75%) reignited hope, but we knew we needed more power.
          </p>
        </TimelinePhase>

        {/* Phase 4: Breakthrough */}
        <TimelinePhase 
          date="Week 9-12" 
          title="Breakthrough: Fine-Tuning to 90%"
          iconGradient={styles.gradientCyanPurple} // Brightest gradient for success
          position={4}
        >
          <p>
            Shifting to transfer learning was game-changing. We adopted <strong>Hubert Large</strong> (pretrained on vast audio), fine-tuned with LoRA adapters for efficiency. Initial runs hit 85% – a massive leap!
          </p>
          <p>
            We iterated relentlessly. After countless trials and hyperparameter tuning, we achieved our peak: <span className={styles.highlightResult}>90% accuracy</span>. The model now handles real-world variations like accents and background noise.
          </p>
        </TimelinePhase>

      </div>

      {/* --- Conclusion Section --- */}
      <section className={styles.conclusion}>
        <div className={styles.conclusionContent}>
          <h2 className={styles.conclusionTitle}>Lessons Learned & Future Horizons</h2>
          <p className={styles.conclusionText}>
            This journey wasn't linear – it was filled with late nights and "aha" moments. We learned that data quality trumps quantity and persistence pays off. EmoQuira isn't just a project; it's a foundation for empathetic AI. Next? Integrating with LLMs for dynamic responses.
          </p>
          <div className={styles.ctaBox}>
            <p>Thanks for joining our story. Ready to experience it?</p>
            <div className={styles.buttonGroup}>
              <a href="/demo" className={styles.btnPrimary}>Try the Demo</a>
              <a href="/methodology" className={styles.btnSecondary}>View Methodology</a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Story;