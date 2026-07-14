import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Home from './pages/Home';
import Education from './pages/Education';
import Donation from './pages/Donation';
import Ecommerce from './pages/Ecommerce';
import Community from './pages/Community';
import KonservatorDashboard from './pages/KonservatorDashboard';
import SellerDashboard from './pages/SellerDashboard';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Routes wrapped with Layout (Navbar + Footer) */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/education" element={<Education />} />
          <Route path="/donation" element={<Donation />} />
          <Route path="/ecommerce" element={<Ecommerce />} />
          <Route path="/community" element={<Community />} />
          <Route path="/dashboard/konservator" element={<KonservatorDashboard />} />
          <Route path="/dashboard/seller" element={<SellerDashboard />} />
        </Route>
        
        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
