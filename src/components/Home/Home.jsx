import React from 'react';
import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { CssBaseline, Container, CircularProgress, Box } from '@mui/material';
import AnimatedSection from '../common/AnimatedSection';

// Lazy load components for better performance
const Header = lazy(() => import('./Header/Header'));
const Features = lazy(() => import('./Features/Features'));
const EmotionDriven = lazy(() => import('./EmotionDriven/EmotionDriven'));
const IntelligentInteractions = lazy(() => import('./IntelligentInteractions/IntelligentInteractions'));
const Revolutionize = lazy(() => import('./Revolutionize/Revolutionize'));

// Loading component for suspense fallback
const Loading = () => (
  <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
    <CircularProgress />
  </Box>
);

const Home = () => {
  return (
    <Suspense fallback={<Loading />}>
      <CssBaseline />
      
      {/* Header Section */}
      <AnimatedSection id="home" delay={0.1}>
        <Header />
      </AnimatedSection>
      
      {/* Features Section */}
      <AnimatedSection id="features" delay={0.2}>
        <Container maxWidth="lg">
          <Features />
        </Container>
      </AnimatedSection>
      
      {/* Emotion Driven Section */}
      <AnimatedSection id="emotion" delay={0.3}>
        <EmotionDriven />
      </AnimatedSection>
      
      {/* Intelligent Interactions Section */}
      <AnimatedSection id="intelligent" delay={0.4}>
        <Container maxWidth="lg">
          <IntelligentInteractions />
        </Container>
      </AnimatedSection>
      
      {/* Revolutionize Section */}
      <AnimatedSection id="revolutionize" delay={0.5}>
        <Revolutionize />
      </AnimatedSection>
    </Suspense>
  );
};

export default Home;
