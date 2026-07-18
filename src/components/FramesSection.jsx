import React, { useState } from 'react';
import SelectModeModal from '../components/SelectModeModal'; // Import modalnya

export default function FramesSection() {
  const [currentPage, setCurrentPage] = useState(1);
  // Tambahkan state untuk mengontrol buka/tutup modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Batasan jumlah item per halaman (4x2 = 8 data)
  const itemsPerPage = 8;

  const allFrames = [
    { id: 1, name: 'Frame 1', photosCount: 3 },
    { id: 2, name: 'Frame 2', photosCount: 3 },
    { id: 3, name: 'Frame 3', photosCount: 3 },
    { id: 4, name: 'Frame 4', photosCount: 3 },
    { id: 5, name: 'Frame 5', photosCount: 3 },
    { id: 6, name: 'Frame 6', photosCount: 3 },
    { id: 7, name: 'Frame 7', photosCount: 3 },
    { id: 8, name: 'Frame 8', photosCount: 3 },
    // Data untuk Page 2
    { id: 9, name: 'Frame 9', photosCount: 3 },
    { id: 10, name: 'Frame 10', photosCount: 3 },
    { id: 11, name: 'Frame 11', photosCount: 3 },
    { id: 12, name: 'Frame 12', photosCount: 3 },
    { id: 13, name: 'Frame 13', photosCount: 3 },
    { id: 14, name: 'Frame 14', photosCount: 3 },
    { id: 15, name: 'Frame 15', photosCount: 3 },
    { id: 16, name: 'Frame 16', photosCount: 3 },
  ];

  {/* ================= LOGIKA SMART PAGINATION ================= */}
  const indexOfLastItem = currentPage * itemsPerPage; 
  const indexOfFirstItem = indexOfLastItem - itemsPerPage; 
  
  const displayedFrames = allFrames.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(allFrames.length / itemsPerPage);

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12">
      
      {/* GRID CONTAINER FRAME */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {displayedFrames.map((frame) => (
          <div 
            key={frame.id} 
            className="group border border-gray-300 rounded-2xl p-3 flex flex-col bg-white shadow-sm hover:shadow-md transition-all duration-300"
          >
            {/* PLACEHOLDER GAMBAR - Ditambahkan fungsi onClick untuk memicu modal */}
            <div 
              onClick={() => setIsModalOpen(true)}
              className="w-full aspect-[3/4] bg-slate-200 rounded-xl flex items-center justify-center relative overflow-hidden mb-4 cursor-pointer"
            >
              <svg className="absolute inset-0 w-full h-full text-slate-300" viewBox="0 0 100 100" preserveAspectRatio="none">
                <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="1.5" />
                <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              
              <div className="w-1/2 h-1/2 bg-white/40 border-2 border-white/60 rounded flex items-center justify-center z-10 backdrop-blur-[1px] transition-opacity duration-300 group-hover:opacity-0">
                <span className="text-slate-400 text-xs font-medium">Frame Space</span>
              </div>

              {/* OVERLAY HOVER "TAKE PHOTO" */}
              <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px] flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out">
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm text-gray-800 font-bold text-xs sm:text-sm transform scale-95 group-hover:scale-100 transition-transform duration-300">
                  <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>Take Photo</span>
                </div>
              </div>
            </div>

            {/* INFO FRAME */}
            <div className="px-1 pb-1">
              <h3 className="text-sm font-bold text-gray-900 mb-1">{frame.name}</h3>
              <div className="flex items-center gap-1.5 text-gray-500">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-xs font-medium">{frame.photosCount} Photos</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ================= NAVIGATION CONTROLLER ================= */}
      <div className="flex justify-center mt-6">
        <div className="inline-flex items-center justify-between border border-gray-300 rounded-full py-2 px-4 min-w-[240px] sm:min-w-[280px] bg-white shadow-xs">
          
          {/* Tombol Panah Kiri */}
          <button 
            className={`p-1 rounded-full transition-colors cursor-pointer ${currentPage === 1 ? 'text-gray-200 cursor-not-allowed' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'}`}
            onClick={handlePrevPage}
            disabled={currentPage === 1}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          {/* Label Dinamis */}
          <span className="text-sm font-medium text-gray-700 select-none">
            Page {currentPage}
          </span>
          
          {/* Tombol Panah Kanan */}
          <button 
            className={`p-1 rounded-full transition-colors cursor-pointer ${currentPage === totalPages ? 'text-gray-200 cursor-not-allowed' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'}`}
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
          
        </div>
      </div>

      {/* ================= MODAL SELECT MODE INTERAKTIF ================= */}
      <SelectModeModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

    </section>
  );
}