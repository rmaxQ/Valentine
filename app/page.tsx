"use client";

import { useState, useEffect } from "react";
import confetti from "canvas-confetti";

export default function Home() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  // Nowy stan do śledzenia aktualnego zdjęcia w pokazie slajdów
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  // Lista zdjęć do pokazu slajdów (przed kliknięciem TAK)
  // Wybrałem te radosne i kolorowe
  const slideshowImages = [
    "2.jpeg", // Żółta sukienka
    "6.jpeg", // Serduszko w lustrze
    "4.jpeg", // "Na barana" czarno-białe
    "7.jpeg", // Diabelski młyn
  ];

  // Logika powiększania przycisku
  const yesButtonSize = noCount * 20 + 16;
  // Jeśli kliknięto "Nie" więcej niż 6 razy, włączamy tryb "Pełny Ekran"
  const isFullScreen = noCount > 6;

  // Efekt do automatycznej zmiany zdjęć (działa tylko gdy nie kliknięto jeszcze TAK)
  useEffect(() => {
    if (yesPressed) return;

    const interval = setInterval(() => {
      setCurrentPhotoIndex((prevIndex) =>
        prevIndex === slideshowImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000); // Zmiana zdjęcia co 3 sekundy

    return () => clearInterval(interval); // Sprzątanie po efekcie
  }, [yesPressed, slideshowImages.length]);

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const handleYesClick = () => {
    setYesPressed(true);
    triggerConfetti();
  };

  // Funkcja odpalająca konfetti (serduszka i kolory)
  const triggerConfetti = () => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff69b4', '#ffc0cb', '#ff1493']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff69b4', '#ffc0cb', '#ff1493']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const getNoButtonText = () => {
    const phrases = [
      "Nie",
      "Na pewno?",
      "Jesteś pewna?",
      "Proszę 🥺",
      "Ostatnia szansa!",
      "Naprawdę nie?",
      "Pomyśl jeszcze raz!",
      "Może jednak?",
      "Będę smutny 😭",
      "No weź...",
      "Złamałaś mi serce 💔",
    ];
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#ffe4e6] text-[#5c3a41] overflow-hidden p-4 transition-colors duration-500">
      {yesPressed ? (
        // --- Ekran SUKCESU (Po kliknięciu TAK) ---
        <div className="flex flex-col items-center animate-fade-in z-10 relative">
          {/* Główne zdjęcie końcowe (czarno-białe z napisem) */}
          <div className="relative mb-6 transform hover:scale-105 transition-transform duration-300">
             <img 
              src="1.jpeg" 
              alt="My razem"
              className="rounded-xl shadow-2xl max-w-[350px] md:max-w-[400px] border-4 border-white rotate-[-2deg]"
            />
          </div>
         
          <div className="text-4xl md:text-6xl font-bold text-center text-rose-600 drop-shadow-sm font-serif">
            Jupi! Wiedziałem! 💖<br/>Do zobaczenia 13-go na dworcu!
          </div>
        </div>
      ) : (
        // --- Ekran PYTANIA (Przed kliknięciem TAK) ---
        <>
          {/* Pokaz slajdów nad pytaniem (znika przy "full screen takeover") */}
          {!isFullScreen && (
            <div className="relative w-72 h-96 mb-10">
               {slideshowImages.map((img, index) => (
                  <img
                    key={img}
                    src={img}
                    alt="Nasze wspomnienia"
                    // Magia CSS: Pokazujemy tylko aktualne zdjęcie, reszta jest ukryta (opacity-0)
                    // Dodajemy stylowanie a'la polaroid: ramka, cień, lekki obrót
                    className={`absolute top-0 left-0 w-full h-full object-cover rounded-xl shadow-xl border-[6px] border-white transition-all duration-700 ease-in-out transform rotate-2
                      ${index === currentPhotoIndex ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
                  />
               ))}
            </div>
          )}

          {/* Nagłówek znika, gdy przycisk robi się ogromny */}
          {!isFullScreen && (
            <h1 className="text-4xl md:text-6xl font-bold mb-12 text-center leading-tight font-serif drop-shadow-sm">
              💖 Patka, czy zostaniesz moją walentynką? 💖
            </h1>
          )}

          <div className="flex flex-wrap justify-center items-center gap-6 w-full relative z-20">
            <button
              className={`bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-full shadow-lg transition-all duration-300 ease-out transform hover:scale-110 hover:shadow-xl ${
                isFullScreen ? "fixed inset-0 z-50 w-screen h-screen flex items-center justify-center text-9xl font-black" : "py-4 px-10"
              }`}
              style={{ fontSize: isFullScreen ? "5rem" : yesButtonSize }}
              onClick={handleYesClick}
            >
              {isFullScreen ? "TAK! (Klikaj!)" : "Tak! 🥰"}
            </button>

            {/* Przycisk NIE znika w trybie pełnoekranowym */}
            {!isFullScreen && (
              <button
                onClick={handleNoClick}
                className="bg-white text-rose-500 border-2 border-rose-200 hover:bg-rose-50 hover:border-rose-300 font-bold py-4 px-10 rounded-full shadow-md transition-all duration-200"
              >
                {getNoButtonText()}
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}