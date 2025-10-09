import React from "react";

const LoadingSpinner = () => {
  const neonColor = "#9F62F2";

  return (
    <div className="flex flex-col items-center justify-center h-screen w-full bg-black overflow-hidden">
      <h1
        className="text-6xl font-bold tracking-widest animate-pulse"
        style={{
          color: neonColor,
          textShadow: `0 0 10px ${neonColor}, 0 0 20px ${neonColor}, 0 0 40px ${neonColor}, 0 0 80px ${neonColor}`,
          letterSpacing: "0.25em",
        }}
      >
        Loading...
      </h1>

      <style>{`
        @keyframes flicker {
          0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% {
            opacity: 1;
          }
          20%, 22%, 24%, 55% {
            opacity: 0.6;
          }
        }
        .animate-flicker {
          animation: flicker 2s infinite;
        }
      `}</style>
    </div>
  );
};

export default LoadingSpinner;
