import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LocalModePage() {
  const navigate = useNavigate();

  // --- 1. STATE LOGIC ---
  const [timerStage, setTimerStage] = useState(0); 
  const [countdown, setCountdown] = useState(null); 
  const [isMirror, setIsMirror] = useState(false);
  const [isFlashOn, setIsFlashOn] = useState(false); 
  const [isFlashTriggered, setIsFlashTriggered] = useState(false); 
  const [isLive, setIsLive] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);
  const [isCapturingSeries, setIsCapturingSeries] = useState(false); 

  const [photos, setPhotos] = useState([
    null, null, null, null, null, null
  ]);

  // --- REFS FOR ASYNC SYNCING ---
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const photosRef = useRef(photos);
  const timerTimeoutRef = useRef(null); 

  // Sinkronisasi ref dengan state photos terbaru
  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);

  // Bersihkan timeout
  useEffect(() => {
    return () => {
      if (timerTimeoutRef.current) clearTimeout(timerTimeoutRef.current);
    };
  }, []);

  // --- CAMERA INITIALIZATION & CLEANUP ---
  useEffect(() => {
    let localStream = null;

    navigator.mediaDevices.getUserMedia({ 
      video: { width: 1280, height: 720, facingMode: "user" } 
    })
    .then((stream) => {
      localStream = stream;
      setCameraStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    })
    .catch((err) => {
      console.error("Gagal mengakses kamera: ", err);
      alert("Aplikasi membutuhkan izin kamera untuk berfungsi. Silakan izinkan akses kamera pada browser Anda.");
    });

    return () => {
      if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
      }
      if (timerTimeoutRef.current) {
        clearTimeout(timerTimeoutRef.current);
      }
    };
  }, []);

  // --- HANDLER FUNCTIONS ---
  const handleTimerTap = () => {
    if (isCapturingSeries) return; 
    setTimerStage((prev) => (prev + 1) % 4);
  };

  const getTimerLabel = () => {
    if (timerStage === 1) return '3s';
    if (timerStage === 2) return '5s';
    if (timerStage === 3) return '10s';
    return 'OFF';
  };

  const getTimerSeconds = () => {
    if (timerStage === 1) return 3;
    if (timerStage === 2) return 5;
    if (timerStage === 3) return 10;
    return 0;
  };

  // Menghitung jumlah foto yang sudah diambil
  const takenPhotosCount = photos.filter(p => p !== null).length;
  // validasi (6 foto)
  const isPhotosComplete = takenPhotosCount === 6;

  const handleResetPhotos = () => {
    if (window.confirm("Apakah kamu yakin ingin mengulang semua foto dari awal?")) {
      if (timerTimeoutRef.current) clearTimeout(timerTimeoutRef.current);
      setPhotos([null, null, null, null, null, null]);
      setIsCapturingSeries(false);
      setCountdown(null);
    }
  };

  // Fungsi Jepret Kamera
  const capturePhoto = () => {
    const nextEmptyIndex = photosRef.current.findIndex(p => p === null);
    
    if (nextEmptyIndex === -1) return false;

    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      if (isMirror) {
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
      }

      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const imageDataUrl = canvas.toDataURL('image/jpeg');

      const updatedPhotos = [...photosRef.current];
      updatedPhotos[nextEmptyIndex] = imageDataUrl;
      setPhotos(updatedPhotos);

      if (isFlashOn) {
        setIsFlashTriggered(true);
        setTimeout(() => setIsFlashTriggered(false), 150);
      }

      return true;
    }
    return false;
  };

  // LOGIKA Timer Countdown
  const runSingleCountdown = (currentSeconds) => {
    const delay = timerStage === 0 ? 500 : 1000;

    const nextEmptyIndex = photosRef.current.findIndex(p => p === null);
    if (nextEmptyIndex === -1) {
      setIsCapturingSeries(false);
      setCountdown(null);
      alert("Proses selesai! Seluruh slot foto telah terisi penuh.");
      return;
    }

    if (currentSeconds > 0) {
      setCountdown(currentSeconds);
      timerTimeoutRef.current = setTimeout(() => {
        runSingleCountdown(currentSeconds - 1);
      }, delay);
    } else {
      setCountdown(null);
      capturePhoto();

      const checkNextIndex = photosRef.current.findIndex(p => p === null);
      if (checkNextIndex !== -1) {
        timerTimeoutRef.current = setTimeout(() => {
          const nextStartSeconds = getTimerSeconds() > 0 ? getTimerSeconds() : 1;
          runSingleCountdown(nextStartSeconds);
        }, delay);
      } else {
        setIsCapturingSeries(false);
        alert("Proses selesai! Seluruh slot foto telah terisi penuh.");
      }
    }
  };

  const handleCaptureClick = () => {
    const nextEmptyIndex = photos.findIndex(p => p === null);
    if (nextEmptyIndex === -1) {
      alert("Slot foto sudah penuh! Silakan reset terlebih dahulu.");
      return;
    }

    if (isCapturingSeries) return; 

    setIsCapturingSeries(true);
    const startSeconds = getTimerSeconds() > 0 ? getTimerSeconds() : 1;
    runSingleCountdown(startSeconds);
  };

  const handleRetake = (index) => {
    const updatedPhotos = [...photos];
    updatedPhotos[index] = null;
    setPhotos(updatedPhotos);
  };

  return (
    <div className="w-full min-h-[calc(100vh-70px)] bg-white py-6 md:py-10 px-4 sm:px-8 md:px-12 lg:px-16 max-w-[1440px] mx-auto select-none">
      
      {/* FLASH SATU LAYAR BROWSER */}
      {isFlashTriggered && (
        <div className="fixed inset-0 bg-white z-50 pointer-events-none transition-none" />
      )}

      {/* Hidden Canvas */}
      <canvas ref={canvasRef} className="hidden"></canvas>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* ================= SISI KIRI: PANEL KAMERA ================= */}
        <div className="lg:col-span-7 w-full flex flex-col">
          <div className="w-full h-full min-h-[500px] lg:min-h-[0px] bg-[#D2D4D9] rounded-2xl relative overflow-hidden border border-gray-400 shadow-sm flex flex-col justify-between p-6">
            
            <video 
              ref={videoRef}
              autoPlay 
              playsInline
              muted
              className={`absolute inset-0 w-full h-full object-cover z-0 ${isMirror ? 'scale-x-[-1]' : ''}`}
            />

            {/* Overlay Angka Countdown */}
            {countdown !== null && timerStage > 0 && (
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center z-20 pointer-events-none">
                <span className="text-white text-8xl md:text-9xl font-black tracking-wider drop-shadow-lg scale-110 animate-pulse">
                  {countdown}
                </span>
              </div>
            )}

            {/* Top Bar Controls */}
            <div className="flex flex-wrap items-center gap-2 z-10 w-full justify-center">
              
              <button 
                type="button"
                onClick={handleTimerTap}
                disabled={isCapturingSeries}
                className={`px-3 py-1.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 border border-white ${
                  isCapturingSeries ? 'opacity-50 cursor-not-allowed' : ''
                } ${
                  timerStage > 0 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-[#555A60] text-gray-200 hover:bg-black/80'
                }`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <span>Timer: {getTimerLabel()}</span>
              </button>

              <button 
                type="button"
                onClick={() => setIsMirror(!isMirror)}
                className={`px-3 py-1.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 border border-white ${
                  isMirror 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-[#555A60] text-gray-200 hover:bg-black/80'
                }`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <line x1="12" y1="2" x2="12" y2="22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 2"/>
                  <path d="M10 6L4 12L10 18V6Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" fill="none"/>
                  <path d="M14 6L20 12L14 18V6Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" fill="none"/>
                </svg>
                <span>Mirror</span>
              </button>

              <button 
                type="button"
                onClick={() => setIsFlashOn(!isFlashOn)}
                disabled={isCapturingSeries}
                className={`px-3 py-1.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 border border-white ${
                  isCapturingSeries ? 'opacity-50 cursor-not-allowed' : ''
                } ${
                  isFlashOn 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-[#555A60] text-gray-200 hover:bg-black/80'
                }`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M13 2L6.5 13H12L11 22L18.5 11H13L14 2Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Flash: {isFlashOn ? 'ON' : 'OFF'}</span>
              </button>

              <button 
                type="button"
                onClick={() => setIsLive(!isLive)}
                className={`px-3 py-1.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 border border-white ${
                  isLive 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-[#555A60] text-gray-200 hover:bg-black/80'
                }`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" fill="none"/>
                  <circle cx="12" cy="12" r="4" fill="currentColor"/>
                </svg>
                <span>Live</span>
              </button>
            </div>

            {/* Tombol Shutter */}
            <div className="w-full flex justify-center pb-2 z-10">
              <button 
                type="button"
                onClick={handleCaptureClick}
                disabled={isCapturingSeries} 
                className={`w-16 h-16 md:w-20 md:h-20 bg-white rounded-full border-4 border-blue-600 flex items-center justify-center text-blue-600 hover:bg-blue-50 transition-transform active:scale-95 shadow-lg cursor-pointer ${
                  isCapturingSeries ? 'opacity-40 cursor-not-allowed scale-90' : ''
                }`}
              >
                <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
            </div>

          </div>
        </div>

        {/* ================= SISI KANAN: PANEL PREVIEW FOTO ================= */}
        <div className="lg:col-span-5 w-full bg-white border border-gray-300 rounded-2xl p-6 flex flex-col justify-between shadow-xs">
          
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
              <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">Photos</h2>
              <span className="text-lg font-bold text-gray-500">{takenPhotosCount}/6</span>
            </div>

            <div className="grid grid-cols-2 gap-3 bg-white p-2 rounded-xl">
              {photos.map((photo, index) => (
                <div 
                  key={index}
                  className="w-full aspect-[4/3] bg-[#A2A6B0] rounded-xl relative overflow-hidden border border-gray-300 flex items-center justify-center shadow-xs"
                >
                  {photo ? (
                    <>
                      <img src={photo} alt={`Hasil ${index + 1}`} className="w-full h-full object-cover" />
                      <button 
                        type="button"
                        onClick={() => handleRetake(index)}
                        disabled={isCapturingSeries}
                        className={`absolute bottom-2 left-2 w-8 h-8 bg-white text-gray-950 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors cursor-pointer shadow-md border border-gray-200 z-10 ${
                          isCapturingSeries ? 'opacity-30 cursor-not-allowed' : ''
                        }`}
                        title="Retake ulang foto ini"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                          <polyline points="3 3 3 8 8 8" />
                        </svg>
                      </button>
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center text-white/90">
                      <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="text-[10px] font-bold">Slot {index + 1}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 mt-6">
            {/*RESET BUTTON: Disabled jika belum ada foto diambil atau sedang memotret */}
            <button 
              type="button"
              onClick={handleResetPhotos}
              disabled={takenPhotosCount === 0 || isCapturingSeries}
              className={`w-full font-bold py-2.5 rounded-lg border text-xs md:text-sm shadow-xs transition-colors ${
                takenPhotosCount === 0 || isCapturingSeries
                  ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed opacity-60'
                  : 'bg-white border-blue-600 text-blue-600 hover:bg-blue-50 cursor-pointer'
              }`}
            >
              Reset
            </button>

            {/* CONTINUE BUTTON: Disabled & Abu-abu jika foto belum lengkap (6/6) atau sedang memotret */}
            <button 
              type="button"
              onClick={() => navigate('/edit-photo')}
              disabled={!isPhotosComplete || isCapturingSeries}
              className={`w-full font-bold py-3 rounded-lg text-sm shadow-xs block text-center tracking-wide transition-all ${
                !isPhotosComplete || isCapturingSeries
                  ? 'bg-gray-300 text-gray-500 border border-gray-300 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer'
              }`}
            >
              Continue to edit
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}