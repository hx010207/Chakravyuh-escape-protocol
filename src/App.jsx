import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Registration from './pages/Registration';
import Hackathon from './pages/Hackathon';
import CTFArena from './pages/CTFArena';
import Auction from './pages/Auction';
import Workshop from './pages/Workshop';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/hackathon" element={<Hackathon />} />
          <Route path="/ctf-arena" element={<CTFArena />} />
          <Route path="/auction" element={<Auction />} />
          <Route path="/workshop" element={<Workshop />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
