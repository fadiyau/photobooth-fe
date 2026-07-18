import React from 'react';
import { Routes, Route } from 'react-router-dom'; 
import Navbar from './components/Navbar'; 
import HomePage from './pages/HomePage'; 
import FramePage from './pages/FramePage'; 
import LoginPage from './pages/LoginPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import SignUpPage from './pages/SignUpPage';
import LocalModePage from './pages/LocalModePage';

function App() {
  return (
    <>
      <Navbar /> 
      
      <main className="pt-16 md:pt-20">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/frames" element={<FramePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/local-mode" element={<LocalModePage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;