import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import BugList from './components/BugList';
import AddBug from './components/AddBug';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/bugs" element={<BugList />} />
          <Route path="/bugs/new" element={<AddBug />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
