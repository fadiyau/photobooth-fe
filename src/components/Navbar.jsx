import React, { useState } from 'react'
import { NavLink } from 'react-router-dom';


function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
      <nav className="fixed top-0 left-0 z-50 w-full border-b border-gray-200 bg-white text-gray-700 shadow-xs">
        <div className="mx-auto flex h-16 md:h-20 items-center justify-between gap-8 px-4 sm:px-6 md:px-10 lg:px-16 max-w-[1600px]">
          
          {/* ================= BAGIAN KIRI: LOGO ================= */}
          <div className="flex items-center justify-start gap-1.5 md:gap-2 font-semibold text-base sm:text-lg md:text-xl text-slate-800">
            <div className="flex h-5 w-5 md:h-6 md:w-6 items-center justify-center border-2 border-slate-700 rounded-sm shrink-0">
              <span className="text-[10px] md:text-xs font-bold text-slate-700">✕</span>
            </div>
            <span className="tracking-tight truncate">OnlinePhotobooth</span>
          </div>

          {/* ================= BAGIAN TENGAH: MENU (Desktop) ================= */}
          <div className="hidden md:flex items-center justify-center gap-2 lg:gap-4 h-full">
            
            {/* NavLink Home (Desktop) */}
            <NavLink 
              to="/"
              className={({ isActive }) => `flex items-center gap-2 px-4 h-full text-sm lg:text-base font-medium transition-all cursor-pointer border-b-2 ${
                isActive 
                  ? 'border-slate-900 text-slate-900 font-semibold' 
                  : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
               <svg viewBox="0 -0.5 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 lg:w-10 lg:h-10 shrink-0 transition-transform group-hover:scale-105">
                <path fillRule="evenodd" clipRule="evenodd" d="M18.867 15.8321L18.873 10.0391L14.75 5.92908C13.5057 4.69031 11.4942 4.69031 10.25 5.92908L6.13599 10.0291V15.8291C6.1393 17.5833 7.56377 19.0028 9.31799 19.0001H15.685C17.438 19.0029 18.862 17.5851 18.867 15.8321Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M19.624 6.01807C19.624 5.60385 19.2882 5.26807 18.874 5.26807C18.4598 5.26807 18.124 5.60385 18.124 6.01807H19.624ZM18.874 10.0391H18.124C18.124 10.2384 18.2033 10.4295 18.3445 10.5702L18.874 10.0391ZM19.9705 12.1912C20.2638 12.4837 20.7387 12.4829 21.0311 12.1896C21.3236 11.8962 21.3229 11.4214 21.0295 11.1289L19.9705 12.1912ZM6.66552 10.5602C6.95886 10.2678 6.95959 9.79289 6.66714 9.49955C6.3747 9.20621 5.89982 9.20548 5.60648 9.49793L6.66552 10.5602ZM3.97048 11.1289C3.67714 11.4214 3.67641 11.8962 3.96886 12.1896C4.2613 12.4837 4.73618 12.4837 5.02952 12.1912L3.97048 11.1289ZM13.75 19.0001C13.75 19.4143 14.0858 19.7501 14.5 19.7501C14.9142 19.7501 15.25 19.4143 15.25 19.0001H13.75ZM9.75 19.0001C9.75 19.4143 10.0858 19.7501 10.5 19.7501C10.9142 19.7501 11.25 19.4143 11.25 19.0001H9.75ZM18.124 6.01807V10.0391H19.624V6.01807H18.124ZM18.3445 10.5702L19.9705 12.1912L21.0295 11.1289L19.4035 9.50792L18.3445 10.5702ZM5.60648 9.49793L3.97048 11.1289L5.02952 12.1912L6.66552 10.5602L5.60648 9.49793ZM15.25 19.0001V17.2201H13.75V19.0001H15.25ZM15.25 17.2201C15.25 15.7013 14.0188 14.4701 12.5 14.4701V15.9701C13.1904 15.9701 13.75 16.5297 13.75 17.2201H15.25ZM12.5 14.4701C10.9812 14.4701 9.75 15.7013 9.75 17.2201H11.25C11.25 16.5297 11.8096 15.9701 12.5 15.9701V14.4701ZM9.75 17.2201V19.0001H11.25V17.2201H9.75Z" fill="currentColor"/>
              </svg>
              <span>Home</span>
            </NavLink>

            {/* NavLink Frames (Desktop) */}
            <NavLink 
              to="/frames"
              className={({ isActive }) => `flex items-center gap-2 px-4 h-full text-sm lg:text-base font-medium transition-all cursor-pointer border-b-2 ${
                isActive 
                  ? 'border-slate-900 text-slate-900 font-semibold' 
                  : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              <svg viewBox="0 0 750 750" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 lg:w-10 lg:h-10 shrink-0 transition-transform group-hover:scale-105">
                <path d="M369.35 463.41c11.11 17.57 31.03 24.53 50.87 26.32 49.49 10.46 55.43-68.91 29.62-95.25 27.04-25.44 20.63-68.13-14.31-82.44-18.62-6.52-45.85-14.47-58.97 5.42-16.23-17.24-48.33-16.48-66-1.71-14.33 13.39-15.28 37.93-2.52 52.71-25.81 9.38-35.31 44.32-24.66 68.03 14.37 29.54 58.38 52.21 85.96 26.92Zm-34.5-79.4c11.92.49 13.72-20.08 3.53-24.11-42.14-14.25-9.66-35.28 18.21-26.17 10.62 1.8 14.43 25.92 26.58 11.26 3.12-.76 5.19-3.23 6.7-5.9 5.14-11.3 17.66-8.3 27.73-7.45 13.55 1.3 30.23 4.6 36.19 18.46 3.88 14.22-6.74 29.46-20.9 32.24-10.87-1.89-15.46 11.49-11.24 19.8 5.74 9.49 15.83 12.36 17.4 25.6-.92 11.26 3.23 32.62-12.11 34.67-35.43 1.31-31.47-4.7-50.52-28.66-11.94-10-20.04 8.47-31.56 9.02-18.72.23-43.77-7.57-50.41-26.68-2.7-25.1 19.55-32.19 40.4-32.09Z"/>
                <path d="M380.21 406.2c12.11 2.11 17.71-14.1 12.37-23.15-4.26-6.11-9.57-15.74-18-15.41-10.98-1.25-13.63 13.67-11.87 21.9,1.91,8.29,9.3 14.88 17.5 16.67Z"/>
                <path d="M584.3 452.84c1.73-43.49,7.34-86.84,5.87-130.42-1.63-27.48-6.32-54.88-11.87-81.83-5.8-19.58-13.47-57.21-36.13-62.64-27.86-4.41-55.06.83-82.17 6.84-7.45-19.12-16.15-41.64-37.11-48.71-46.46-10.85-113.94,1.78-105.95 62.93,.01,.13,.03,.26,.05,.39-13.08,1.06-26.21,1.51-39.25 3.07-11.41,1.63-22.44,5.21-33.75,7.35-16.87,2.78-33.45,7.05-50.22 10.34-12.22,.71-23.8,4.71-20.52 19.26-8.76,24.94-3.98,52-5.97,77.89-7.46,51.81-5.28,104.11-7.6,156.24-1.18,31.28,7.5,61.75,14.13,92.05,5.22,16.17,5.12,46.74,25,51.33,14.41,1.68,28.93-1.75,43.41-1.28,20.33,.02,40.73-.15,60.95-2.5,35.18-5.48,69.2-18.75,105.3-18.21,17.48-.7,34.75,2.53,52.1,4.12,21.42,2.27,42.96,2.44,64.45,3.62,16.82,.01,38.52,4.8,51.44-8.56,21.11-26.48,3.85-103.72,7.84-141.28ZM417.96,160.23c13.21,3.85,20.68,15.84,26.07,28.13-11.49,2.53-22.99,4.89-34.53,6.4-24.38,3.71-48.94,.31-73.36,2.59,.76-5.15,.46-10.45,1.86-15.5,12.6-25.25,55.58-27.13,79.96-21.61Zm-197.41,116.47c49.97-.32,100.2-1.93,149.8-8.78,47.44-4.55,95.3-5.11,142.42-12.74,5.1,28.35,2.83,57.19,3.15,85.83,.53,68.34,11.94,135.86,23.08,203.06-45.84-3.51-92.01-8.18-137.82-.97-24.75,2.47-48.49,10.66-72.99,14.39-30.9,5.25-62.12,6.83-93.42,6.64-1.69-.03-3.39,.03-5.08,.03-6.89-44.03-4.4-88.52-3.79-132.86,.01-51.53-1.7-103.39-5.35-154.6Zm350,216.58c-3.68,25.75,.07,53.37-9.38,77.92-26.16,5.49-53.49,3.25-80.09,5.38-28.18,2.21-56.42,3.14-84.68,2-36.44-3.09-72.93-1.43-109.18,2.72,10.03-2.41,20.07-4.78,30.16-6.54,31.41-5.35,63.42-4.79,95.16-6.69,34.47,.67,68.93,2.08,103.42,.72,12.81-.19,31.46,1.1,36.37-13.86,2.14-21.72-8.28-43.51-9.48-65.4-2.83-26.39,.38-52.91,.85-79.33,.17-38.47-5.86-76.55-8.25-114.88,.05-15.99,1.8-32.13-.01-48.06-.72-13.92-11.35-28.07-26.49-22.44-20.33,3.14-40.03,9.08-60.06,13.61-23.59,5.5-47.65,8.87-71.89,9.41-30.62,.73-61.23,1.72-91.85,2-18.9,.15-37.84-.87-56.73,.28-13.86-1.81-24.42,10.29-16.14,22.69-7.63,5.74-3.05,17.48-4.41,25.76-.58,8.76-1.58,17.49-1.85,26.26-1.87,51.11-3.86,102.31-1.25,153.43,4.83,28.08-14,99.65,16.53,112.9-1.43,.25-2.86,.51-4.29,.76-4.66,.2-9.47,.54-13.98-.87-5.66-21.8-7.41-44.48-13.73-66.16-8.61-26.06-15.13-52.79-14.37-80.45,.75-40.16,6.68-80.17,11.03-120.08,3.51-26.07-.55-52.62,6.29-78.25,40.55-9.63,81.06-12.56,122.6-17.28,45.28-8.59,90.39-19.92,136.44-23.19,29.69-1.11,59.68-2.12,89.21,1.68,26.15,32.14,25.35,77.82,25.78,117.48Z"/>
              </svg>
              <span>Frames</span>
            </NavLink>

            {/* NavLink Gallery (Desktop) */}
            <NavLink 
              to="/gallery"
              className={({ isActive }) => `flex items-center gap-2 px-4 h-full text-sm lg:text-base font-medium transition-all cursor-pointer border-b-2 ${
                isActive 
                  ? 'border-slate-900 text-slate-900 font-semibold' 
                  : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 lg:w-7 lg:h-7 shrink-0 transition-transform group-hover:scale-105">
                <path d="M22 13.4375C22 17.2087 22 19.0944 20.8284 20.2659C19.6569 21.4375 17.7712 21.4375 14 21.4375H10C6.22876 21.4375 4.34315 21.4375 3.17157 20.2659C2 19.0944 2 17.2087 2 13.4375C2 9.66626 2 7.78065 3.17157 6.60907C4.34315 5.4375 6.22876 5.4375 10 5.4375H14C17.7712 5.4375 19.6569 5.4375 20.8284 6.60907C21.4921 7.27271 21.7798 8.16545 21.9045 9.50024" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M3.98779 6C4.10022 5.06898 4.33494 4.42559 4.82498 3.93726C5.76553 3 7.27932 3 10.3069 3H13.5181C16.5457 3 18.0595 3 19 3.93726C19.4901 4.42559 19.7248 5.06898 19.8372 6" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="17.5" cy="9.9375" r="1.5" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M2 13.9376L3.75159 12.405C4.66286 11.6077 6.03628 11.6534 6.89249 12.5096L11.1822 16.7993C11.8694 17.4866 12.9512 17.5803 13.7464 17.0214L14.0446 16.8119C15.1888 16.0077 16.7369 16.1009 17.7765 17.0365L21 19.9376" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span>Gallery</span>
            </NavLink>
          </div>

          {/* ================= BAGIAN KANAN ================= */}
          <div className="flex items-center justify-end gap-3 sm:gap-4">
            {isLoggedIn ? (
              <div className="flex items-center gap-2 md:gap-4">
                <div 
                  className="flex items-center gap-2 cursor-pointer group"
                  onClick={() => setIsLoggedIn(false)}
                >
                  <div className="flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-full bg-gray-100 border border-gray-200 text-gray-400 group-hover:bg-gray-200 transition-colors shrink-0">
                    <svg className="h-5 w-5 md:h-6 md:w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <span className="hidden md:block text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors">
                    Username
                  </span>
                </div>

                <button 
                  onClick={() => setIsMenuOpen(true)}
                  className="block md:hidden cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <svg width="32" height="32" viewBox="0 0 40 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-auto">
                    <path d="M14 19H19C19.55 19 20 19.45 20 20C20 20.55 19.55 21 19 21H14C13.45 21 13 20.55 13 20C13 19.45 13.45 19 14 19ZM21 27H26C26.55 27 27 27.45 27 28C27 28.55 26.55 29 26 29H21C20.45 29 20 28.55 20 28C20 27.45 20.45 27 21 27ZM14 23H26C26.55 23 27 23.45 27 24C27 24.55 26.55 25 26 25H14C13.45 25 13 24.55 13 24C13 23.45 13.45 23 14 23Z" fill="#001D6C"/>
                  </svg>
                </button>
              </div>
            ) : (
              <>
                <div className="hidden md:flex items-center gap-3">
                  <NavLink 
                    to="/login" 
                    className="rounded-md border border-blue-600 px-5 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 transition-all cursor-pointer shrink-0"
                  >
                    Log In
                  </NavLink>
                  <NavLink 
                    to="/signup" 
                    className="rounded-md bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 shadow-sm transition-all cursor-pointer shrink-0"
                  >
                    Sign Up
                  </NavLink>
                </div>

                <button 
                  onClick={() => setIsMenuOpen(true)}
                  className="block md:hidden cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <svg width="32" height="32" viewBox="0 0 40 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-auto">
                    <path d="M14 19H19C19.55 19 20 19.45 20 20C20 20.55 19.55 21 19 21H14C13.45 21 13 20.55 13 20C13 19.45 13.45 19 14 19ZM21 27H26C26.55 27 27 27.45 27 28C27 28.55 26.55 29 26 29H21C20.45 29 20 28.55 20 28C20 27.45 20.45 27 21 27ZM14 23H26C26.55 23 27 23.45 27 24C27 24.55 26.55 25 26 25H14C13.45 25 13 24.55 13 24C13 23.45 13.45 23 14 23Z" fill="#001D6C"/>
                  </svg>
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* ======================= COMPONENT SIDEBAR (Mobile) ======================= */}
      <div 
        className={`fixed inset-0 z-50 bg-black/40 transition-opacity duration-300 md:hidden ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      <aside 
        className={`fixed right-0 top-0 z-50 h-full w-[280px] sm:w-[320px] bg-white shadow-xl transform transition-transform duration-300 ease-in-out md:hidden flex flex-col p-5 ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2 font-semibold text-base text-slate-800">
            <div className="flex h-5 w-5 items-center justify-center border-2 border-slate-700 rounded-sm">
              <span className="text-[10px] font-bold text-slate-700">✕</span>
            </div>
            <span className="tracking-tight">OnlinePhotobooth</span>
          </div>
          <button 
            onClick={() => setIsMenuOpen(false)}
            className="text-gray-400 hover:text-gray-600 text-xl font-bold p-1 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Bagian Konten Menu Navigasi Mobile */}
        <div className="flex-1 space-y-2">
          {isLoggedIn && (
            <div className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-100 rounded-xl mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-gray-500 shrink-0">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <span className="text-sm font-semibold text-gray-800">Username</span>
            </div>
          )}
          
          {/* NavLink Home (Mobile) */}
          <NavLink
            to="/" 
            onClick={() => setIsMenuOpen(false)}
            className={({ isActive }) => `w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              isActive
                ? 'bg-slate-100 text-slate-950 font-semibold'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center justify-center w-6 h-6 shrink-0 transform scale-110">
              <svg viewBox="0 -0.5 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <path fillRule="evenodd" clipRule="evenodd" d="M18.867 15.8321L18.873 10.0391L14.75 5.92908C13.5057 4.69031 11.4942 4.69031 10.25 5.92908L6.13599 10.0291V15.8291C6.1393 17.5833 7.56377 19.0028 9.31799 19.0001H15.685C17.438 19.0029 18.862 17.5851 18.867 15.8321Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M19.624 6.01807C19.624 5.60385 19.2882 5.26807 18.874 5.26807C18.4598 5.26807 18.124 5.60385 18.124 6.01807H19.624ZM18.874 10.0391H18.124C18.124 10.2384 18.2033 10.4295 18.3445 10.5702L18.874 10.0391ZM19.9705 12.1912C20.2638 12.4837 20.7387 12.4829 21.0311 12.1896C21.3236 11.8962 21.3229 11.4214 21.0295 11.1289L19.9705 12.1912ZM6.66552 10.5602C6.95886 10.2678 6.95959 9.79289 6.66714 9.49955C6.3747 9.20621 5.89982 9.20548 5.60648 9.49793L6.66552 10.5602ZM3.97048 11.1289C3.67714 11.4214 3.67641 11.8962 3.96886 12.1896C4.2613 12.4837 4.73618 12.4837 5.02952 12.1912L3.97048 11.1289ZM13.75 19.0001C13.75 19.4143 14.0858 19.7501 14.5 19.7501C14.9142 19.7501 15.25 19.4143 15.25 19.0001H13.75ZM9.75 19.0001C9.75 19.4143 10.0858 19.7501 10.5 19.7501C10.9142 19.7501 11.25 19.4143 11.25 19.0001H9.75ZM18.124 6.01807V10.0391H19.624V6.01807H18.124ZM18.3445 10.5702L19.9705 12.1912L21.0295 11.1289L19.4035 9.50792L18.3445 10.5702ZM5.60648 9.49793L3.97048 11.1289L5.02952 12.1912L6.66552 10.5602L5.60648 9.49793ZM15.25 19.0001V17.2201H13.75V19.0001H15.25ZM15.25 17.2201C15.25 15.7013 14.0188 14.4701 12.5 14.4701V15.9701C13.1904 15.9701 13.75 16.5297 13.75 17.2201H15.25ZM12.5 14.4701C10.9812 14.4701 9.75 15.7013 9.75 17.2201H11.25C11.25 16.5297 11.8096 15.9701 12.5 15.9701V14.4701ZM9.75 17.2201V19.0001H11.25V17.2201H9.75Z" fill="currentColor"></path>
              </svg>
            </div>
            <span>Home</span>
          </NavLink>

          {/* NavLink Frames (Mobile) */}
          <NavLink 
            to="/frames"
            onClick={() => setIsMenuOpen(false)}
            className={({ isActive }) => `w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              isActive
                ? 'bg-slate-100 text-slate-950 font-semibold'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center justify-center w-6 h-6 shrink-0 transform scale-125">
               <svg viewBox="0 0 750 750" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 lg:w-10 lg:h-10 shrink-0 transition-transform group-hover:scale-105">
                <path d="M369.35 463.41c11.11 17.57 31.03 24.53 50.87 26.32 49.49 10.46 55.43-68.91 29.62-95.25 27.04-25.44 20.63-68.13-14.31-82.44-18.62-6.52-45.85-14.47-58.97 5.42-16.23-17.24-48.33-16.48-66-1.71-14.33 13.39-15.28 37.93-2.52 52.71-25.81 9.38-35.31 44.32-24.66 68.03 14.37 29.54 58.38 52.21 85.96 26.92Zm-34.5-79.4c11.92.49 13.72-20.08 3.53-24.11-42.14-14.25-9.66-35.28 18.21-26.17 10.62 1.8 14.43 25.92 26.58 11.26 3.12-.76 5.19-3.23 6.7-5.9 5.14-11.3 17.66-8.3 27.73-7.45 13.55 1.3 30.23 4.6 36.19 18.46 3.88 14.22-6.74 29.46-20.9 32.24-10.87-1.89-15.46 11.49-11.24 19.8 5.74 9.49 15.83 12.36 17.4 25.6-.92 11.26 3.23 32.62-12.11 34.67-35.43 1.31-31.47-4.7-50.52-28.66-11.94-10-20.04 8.47-31.56 9.02-18.72.23-43.77-7.57-50.41-26.68-2.7-25.1 19.55-32.19 40.4-32.09Z"/>
                <path d="M380.21 406.2c12.11 2.11 17.71-14.1 12.37-23.15-4.26-6.11-9.57-15.74-18-15.41-10.98-1.25-13.63 13.67-11.87 21.9,1.91,8.29,9.3 14.88 17.5 16.67Z"/>
                <path d="M584.3 452.84c1.73-43.49,7.34-86.84,5.87-130.42-1.63-27.48-6.32-54.88-11.87-81.83-5.8-19.58-13.47-57.21-36.13-62.64-27.86-4.41-55.06.83-82.17 6.84-7.45-19.12-16.15-41.64-37.11-48.71-46.46-10.85-113.94,1.78-105.95 62.93,.01,.13,.03,.26,.05,.39-13.08,1.06-26.21,1.51-39.25 3.07-11.41,1.63-22.44,5.21-33.75,7.35-16.87,2.78-33.45,7.05-50.22 10.34-12.22,.71-23.8,4.71-20.52 19.26-8.76,24.94-3.98,52-5.97,77.89-7.46,51.81-5.28,104.11-7.6,156.24-1.18,31.28,7.5,61.75,14.13,92.05,5.22,16.17,5.12,46.74,25,51.33,14.41,1.68,28.93-1.75,43.41-1.28,20.33,.02,40.73-.15,60.95-2.5,35.18-5.48,69.2-18.75,105.3-18.21,17.48-.7,34.75,2.53,52.1,4.12,21.42,2.27,42.96,2.44,64.45,3.62,16.82,.01,38.52,4.8,51.44-8.56,21.11-26.48,3.85-103.72,7.84-141.28ZM417.96,160.23c13.21,3.85,20.68,15.84,26.07,28.13-11.49,2.53-22.99,4.89-34.53,6.4-24.38,3.71-48.94,.31-73.36,2.59,.76-5.15,.46-10.45,1.86-15.5,12.6-25.25,55.58-27.13,79.96-21.61Zm-197.41,116.47c49.97-.32,100.2-1.93,149.8-8.78,47.44-4.55,95.3-5.11,142.42-12.74,5.1,28.35,2.83,57.19,3.15,85.83,.53,68.34,11.94,135.86,23.08,203.06-45.84-3.51-92.01-8.18-137.82-.97-24.75,2.47-48.49,10.66-72.99,14.39-30.9,5.25-62.12,6.83-93.42,6.64-1.69-.03-3.39,.03-5.08,.03-6.89-44.03-4.4-88.52-3.79-132.86,.01-51.53-1.7-103.39-5.35-154.6Zm350,216.58c-3.68,25.75,.07,53.37-9.38,77.92-26.16,5.49-53.49,3.25-80.09,5.38-28.18,2.21-56.42,3.14-84.68,2-36.44-3.09-72.93-1.43-109.18,2.72,10.03-2.41,20.07-4.78,30.16-6.54,31.41-5.35,63.42-4.79,95.16-6.69,34.47,.67,68.93,2.08,103.42,.72,12.81-.19,31.46,1.1,36.37-13.86,2.14-21.72-8.28-43.51-9.48-65.4-2.83-26.39,.38-52.91,.85-79.33,.17-38.47-5.86-76.55-8.25-114.88,.05-15.99,1.8-32.13-.01-48.06-.72-13.92-11.35-28.07-26.49-22.44-20.33,3.14-40.03,9.08-60.06,13.61-23.59,5.5-47.65,8.87-71.89,9.41-30.62,.73-61.23,1.72-91.85,2-18.9,.15-37.84-.87-56.73,.28-13.86-1.81-24.42,10.29-16.14,22.69-7.63,5.74-3.05,17.48-4.41,25.76-.58,8.76-1.58,17.49-1.85,26.26-1.87,51.11-3.86,102.31-1.25,153.43,4.83,28.08-14,99.65,16.53,112.9-1.43,.25-2.86,.51-4.29,.76-4.66,.2-9.47,.54-13.98-.87-5.66-21.8-7.41-44.48-13.73-66.16-8.61-26.06-15.13-52.79-14.37-80.45,.75-40.16,6.68-80.17,11.03-120.08,3.51-26.07-.55-52.62,6.29-78.25,40.55-9.63,81.06-12.56,122.6-17.28,45.28-8.59,90.39-19.92,136.44-23.19,29.69-1.11,59.68-2.12,89.21,1.68,26.15,32.14,25.35,77.82,25.78,117.48-2.04,56.28,10.01,112.3,4.27,168.5Z"/>
              </svg>
            </div>
            <span>Frames</span>
          </NavLink>

          {/* NavLink Gallery (Mobile) */}
          <NavLink 
            to="/gallery"
            onClick={() => setIsMenuOpen(false)}
            className={({ isActive }) => `w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              isActive
                ? 'bg-slate-100 text-slate-950 font-semibold'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center justify-center w-6 h-6 shrink-0 text-current transform scale-90">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <path d="M22 13.4375C22 17.2087 22 19.0944 20.8284 20.2659C19.6569 21.4375 17.7712 21.4375 14 21.4375H10C6.22876 21.4375 4.34315 21.4375 3.17157 20.2659C2 19.0944 2 17.2087 2 13.4375C2 9.66626 2 7.78065 3.17157 6.60907C4.34315 5.4375 6.22876 5.4375 10 5.4375H14C17.7712 5.4375 19.6569 5.4375 20.8284 6.60907C21.4921 7.27271 21.7798 8.16545 21.9045 9.50024" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
                <path d="M3.98779 6C4.10022 5.06898 4.33494 4.42559 4.82498 3.93726C5.76553 3 7.27932 3 10.3069 3H13.5181C16.5457 3 18.0595 3 19 3.93726C19.4901 4.42559 19.7248 5.06898 19.8372 6" stroke="currentColor" strokeWidth="1.5"></path>
                <circle cx="17.5" cy="9.9375" r="1.5" stroke="currentColor" strokeWidth="1.5"></circle>
                <path d="M2 13.9376L3.75159 12.405C4.66286 11.6077 6.03628 11.6534 6.89249 12.5096L11.1822 16.7993C11.8694 17.4866 12.9512 17.5803 13.7464 17.0214L14.0446 16.8119C15.1888 16.0077 16.7369 16.1009 17.7765 17.0365L21 19.9376" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
              </svg>
            </div>
            <span>Gallery</span>
          </NavLink>
        </div>

        {/* Bagian Bawah Sidebar */}
        <div className="mt-auto pt-5 border-t border-gray-100 space-y-3">
          {!isLoggedIn ? (
            <>
             <NavLink 
                to="/login"
                className="block text-center w-full py-2.5 text-sm font-semibold text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50 transition-all cursor-pointer"
                onClick={() => setIsMenuOpen(false)} // Menutup menu drawer mobile saat diklik
              >
                Log In
            </NavLink>
            
              <NavLink 
                to="/signup"
                className="block text-center w-full py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 shadow-xs transition-all cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign Up
              </NavLink>
            </>
          ) : (
            <NavLink 
              to="/login"
              className="w-full py-2.5 text-sm font-semibold text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50 transition-all cursor-pointer"
              onClick={() => { setIsLoggedIn(false); setIsMenuOpen(false); }}
            >
              Log Out
            </NavLink>
          )}
        </div>
      </aside>
    </>
  )
}

export default Navbar