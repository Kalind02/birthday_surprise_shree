import React, { useState, useEffect } from "react";

const Greeting = ({ startAdventure }) => {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    // Set the countdown time to 15 seconds
    const countdownTime = 15 * 1000; // 5 seconds in milliseconds

    const interval = setInterval(() => {
      const now = new Date();
      const timeRemaining = countdownTime - (now - new Date().setSeconds(0));

      if (timeRemaining <= 0) {
        clearInterval(interval);
        startAdventure(); // Start the adventure after 5 seconds
      } else {
        const seconds = Math.floor(timeRemaining / 1000);
        setTimeLeft(`${seconds}s`);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [startAdventure]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-yellow-400 to-pink-500 p-4">
      <h1 className="text-3xl sm:text-4xl font-bold text-white">🎉 Happy Birthday, Love! 🎉</h1>
      <p className="text-white mt-4 text-base sm:text-lg text-center">
        Ready for a special birthday adventure?
      </p>
      {timeLeft ? (
        <p className="text-white mt-4 text-lg sm:text-xl font-semibold text-center">
          Time remaining: {timeLeft}
        </p>
      ) : (
        <button
          className="mt-6 bg-white text-pink-500 px-6 py-3 rounded-lg font-bold hover:bg-gray-200"
          onClick={startAdventure}
        >
          Start Adventure
        </button>
      )}
    </div>
  );
};

export default Greeting;
