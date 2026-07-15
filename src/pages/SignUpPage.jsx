import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Mencoba Sign Up dengan data:", formData);
    alert("Pendaftaran Berhasil! (Simulasi)");
    navigate('/login');
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto flex bg-white justify-center pt-2 sm:pt-6 md:pt-10 lg:pt-14 pb-12 px-4 sm:px-8 md:px-12 lg:px-16">
      
      {/* Grid Layout Utama */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 lg:gap-16 xl:gap-24 items-stretch">
        
        {/* ================= KOLOM KIRI: PLACEHOLDER GAMBAR ================= */}
        <div className="w-full max-w-xs sm:max-w-sm md:max-w-[450px] lg:max-w-[550px] xl:max-w-[600px] mx-auto aspect-[21/10] md:aspect-square bg-slate-200 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden border border-gray-200 shadow-xs transition-all">
          <svg className="absolute inset-0 w-full h-full text-slate-300" viewBox="0 0 100 100" preserveAspectRatio="none">
            <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="1" />
            <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="1" />
          </svg>
          
          <div className="w-1/4 h-1/4 md:w-1/2 md:h-1/2 bg-white/50 border-2 border-white/80 rounded-xl flex items-center justify-center z-10 backdrop-blur-[1px]">
            <svg className="w-6 h-6 md:w-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        </div>

        {/* ================= KOLOM KANAN: FORM SIGN UP ================= */}
        <div className="w-full max-w-md mx-auto md:mx-0 self-center">
          
          <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-4 md:mb-6 tracking-tight">
            Sign Up
          </h1>

          <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
            
            {/* INPUT FIRST NAME & LAST NAME*/}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs lg:text-sm font-medium text-gray-700 mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  placeholder="Placeholder"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-xs lg:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-gray-400"
                  required
                />
              </div>
              <div>
                <label className="block text-xs lg:text-sm font-medium text-gray-700 mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Placeholder"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-xs lg:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-gray-400"
                  required
                />
              </div>
            </div>

            {/* INPUT USERNAME */}
            <div>
              <label className="block text-xs lg:text-sm font-medium text-gray-700 mb-1">
                Username
              </label>
              <input
                type="text"
                name="username"
                placeholder="Placeholder"
                value={formData.username}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-xs lg:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-gray-400"
                required
              />
            </div>

            {/* INPUT EMAIL */}
            <div>
              <label className="block text-xs lg:text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="Placeholder"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-xs lg:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-gray-400"
                required
              />
            </div>

            {/* INPUT PASSWORD */}
            <div>
              <label className="block text-xs lg:text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Placeholder"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-3 py-2 pr-10 border border-gray-200 rounded-lg bg-gray-50 text-xs lg:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-gray-400"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 focus:outline-none cursor-pointer"
                >
                  {showPassword ? (
                    <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* CHECKBOX REMEMBER ME */}
            <div className="pt-0.5">
              <label className="flex items-center gap-1.5 text-[11px] lg:text-xs font-semibold text-gray-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="w-3.5 h-3.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                Remember me
              </label>
            </div>

            {/* TOMBOL SIGN UP */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-bold py-2.5 rounded-lg hover:bg-blue-700 transition-colors shadow-xs mt-2 cursor-pointer text-xs md:text-sm"
            >
              Sign Up
            </button>

            {/* TEKS LOGIN */}
            <p className="text-center text-[11px] lg:text-xs font-semibold text-gray-600 pt-1">
              Already have an account?{' '}
              <NavLink to="/login" className="text-blue-600 hover:underline font-bold">
                Log In
              </NavLink>
            </p>

          </form>
        </div>

      </div>
    </div>
  );
}