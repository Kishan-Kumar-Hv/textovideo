import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Studio from './pages/Studio';
import Pricing from './pages/Pricing';
import Profile from './pages/Profile';
import About from './pages/About';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  const [user, setUser] = useState(null);
  const [tokens, setTokens] = useState(1000);

  const login = () => setUser({ name: 'Alex Director', email: 'alex@veltrix.com' });
  const logout = () => setUser(null);

  return (
    <ErrorBoundary>
      <Router>
        <Layout user={user} logout={logout} tokens={tokens}>
          <Routes>
            <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Landing />} />
            <Route path="/auth" element={user ? <Navigate to="/dashboard" /> : <Auth onLogin={login} />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/about" element={<About />} />
            
            {/* Protected Routes */}
            <Route 
              path="/dashboard" 
              element={user ? <Dashboard tokens={tokens} /> : <Navigate to="/auth" />} 
            />
            <Route 
              path="/profile" 
              element={user ? <Profile user={user} tokens={tokens} /> : <Navigate to="/auth" />} 
            />
            <Route 
              path="/studio" 
              element={user ? <Studio tokens={tokens} setTokens={setTokens} /> : <Navigate to="/auth" />} 
            />
          </Routes>
        </Layout>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
