import React, { useState, useEffect } from "react";

const Greeting = ({ startAdventure }) => {
  // Set the birthday date (replace with her actual birthday)
  const birthday = new Date("2025-01-28T00:00:00"); // Set to her birthday at midnight
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const timeRemaining = birthday - now;

      if (timeRemaining <= 0) {
        clearInterval(interval);
        startAdventure(); // Start the adventure once the countdown reaches 0
      } else {
        const hours = Math.floor(timeRemaining / (1000 * 60 * 60));
        const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);
        setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [birthday, startAdventure]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-yellow-400 to-pink-500">
      <h1 className="text-4xl font-bold text-white">🎉 Happy Birthday, Love! 🎉</h1>
      <p className="text-white mt-4 text-lg">
        Ready for a special birthday adventure?
      </p>
      {timeLeft ? (
        <p className="text-white mt-4 text-lg">Time remaining: {timeLeft}</p>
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
