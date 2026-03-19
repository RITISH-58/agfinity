import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Entrepreneur from './pages/Entrepreneur';
import BusinessDetails from './pages/BusinessDetails';
import BuyerProfile from './pages/BuyerProfile';
import SuccessStoryDetail from './pages/SuccessStoryDetail';
import Schemes from './pages/Schemes';
import Login from './pages/Login';
import Signup from './pages/Signup';
import OtpVerification from './pages/OtpVerification';
import Profile from './pages/Profile';
import LandDetails from './pages/LandDetails';
import WeatherIntelligence from './pages/WeatherIntelligence';
import CropPlanForm from './components/CropPlanForm';
import CropDashboard from './pages/CropDashboard';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-green-50/50">
          <Navbar />
          <main className="container mx-auto px-4 py-8">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/verify-otp" element={<OtpVerification />} />

              {/* Protected Routes */}
              <Route element={<ProtectedRoute />}>
                <Route path="/entrepreneur" element={<Entrepreneur />} />
                <Route path="/business-details/:id" element={<BusinessDetails />} />
                <Route path="/buyer/:id" element={<BuyerProfile />} />
                <Route path="/success-story/:id" element={<SuccessStoryDetail />} />
                <Route path="/schemes" element={<Schemes />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/profile/add-land" element={<LandDetails />} />
                <Route path="/weather" element={<WeatherIntelligence />} />
                <Route path="/crop-plan" element={<CropPlanForm />} />
                <Route path="/crop-dashboard/:planId" element={<CropDashboard />} />
              </Route>
            </Routes>
          </main>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
