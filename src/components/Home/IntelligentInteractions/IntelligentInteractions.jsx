import React from 'react';
import styles from './IntelligentInteractionsStyle.module.css';

const IntelligentInteractions = () => {
  return (
    <section className={styles.sectionContainer}>
      <div className={styles.contentWrapper}>
        
        {/* Header Text */}
        <div className={styles.header}>
          <h2 className={styles.title}>
            Powering Intelligent <br />
            Interactions
          </h2>
          <p className={styles.subtitle}>
            Our cutting-edge Speech Emotion Recognition technology leverages deep learning and natural language processing to accurately detect a wide range of emotions in real-time.
          </p>
        </div>

        {/* 3-Column Image Grid */}
        <div className={styles.gridContainer}>
          
          {/* Item 1: UI Widget/Dashboard */}
          <div className={styles.gridItem}>
             {/* Placeholder for the dark UI card shown in the left of the image */}
            <img 
              src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop" 
              alt="Voice Analysis Dashboard" 
              className={styles.image}
            />
          </div>

          {/* Item 2: Abstract 3D Shape */}
          <div className={styles.gridItem}>
             {/* Placeholder for the abstract 3D loop shape */}
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop" 
              alt="Speech Pattern Visualization" 
              className={styles.image}
            />
          </div>

          {/* Item 3: User Interaction */}
          <div className={styles.gridItem}>
             {/* Placeholder for the man with phone/hologram */}
            <img 
              src="https://images.unsplash.com/photo-1521791055366-0d553872125f?q=80&w=1000&auto=format&fit=crop" 
              alt="Voice Technology in Use" 
              className={styles.image}
            />
          </div>

        </div>

      </div>
    </section>
  );
};

export default IntelligentInteractions;