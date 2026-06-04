import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import TourList from './pages/TourList';
import TempleList from './pages/TempleList';
import TempleDetail from './pages/TempleDetail';
import Contact from './pages/Contact';
import './styles/global.css';

// HashRouter is required for GitHub Pages (no server-side routing).
// URLs will look like: temples.justharigs.com/#/tours/dd-36

const App: React.FC = () => (
  <Router>
    <Layout>
      <Routes>
        <Route path="/"                   element={<Home />} />
        <Route path="/tours"              element={<TourList />} />
        <Route path="/tours/:tourId"      element={<TempleList />} />
        <Route path="/temples/:templeId"  element={<TempleDetail />} />
        <Route path="/contact"            element={<Contact />} />
      </Routes>
    </Layout>
  </Router>
);

export default App;
