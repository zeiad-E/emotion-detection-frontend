import { CssBaseline, Container, Box, CircularProgress } from '@mui/material';
import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './components/Nav/Nav';
import Footer from './components/Footer/Footer';

// Lazy load main page components
const Home = lazy(() => import('./components/Home/Home'));
const Story = lazy(() => import('./components/Story/Story'));
const Demo = lazy(() => import('./components/Demo/Demo'));
const Docs = lazy(() => import('./components/Docs/Docs'));
const Team = lazy(() => import('./components/Team/Team'));

// Loading component for suspense fallback
const Loading = () => (
  <Box 
    display="flex" 
    justifyContent="center" 
    alignItems="center" 
    minHeight="100vh"
  >
    <CircularProgress />
  </Box>
);

function App() {
  return (
    <Router>
      <CssBaseline />
      <Nav />
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/story" element={<Story />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/team" element={<Team />} />
          {/* Add more routes here as needed */}
        </Routes>
      </Suspense>
      <Footer />
    </Router>
  );
}

export default App;