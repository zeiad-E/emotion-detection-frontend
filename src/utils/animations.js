// Fade in up animation
export const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

// Stagger container for children
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

// Button hover animation
export const buttonHover = {
  scale: 1.05,
  transition: { duration: 0.2 }
};

// Card hover animation
export const cardHover = {
  y: -10,
  boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
  transition: { duration: 0.3 }
};

// Section entrance animation
export const sectionVariants = {
  offscreen: {
    opacity: 0,
    y: 50
  },
  onScreen: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      bounce: 0.4,
      duration: 0.8
    }
  }
};
