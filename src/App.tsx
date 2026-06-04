import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import TourList from './pages/TourList';
import TempleList from './pages/TempleList';
import TempleDetail from './pages/TempleDetail';
import './styles/global.css';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tours" element={<TourList />} />
          <Route path="/tours/:tourId" element={<TempleList />} />
          <Route path="/temples/:templeId" element={<TempleDetail />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
