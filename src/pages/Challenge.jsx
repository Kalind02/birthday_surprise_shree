import React, { useState } from "react";

const Challenge = ({ question, onSolve }) => {
  const [answer, setAnswer] = useState("");
  const [hint, setHint] = useState(""); // State for the hint
  const [attempted, setAttempted] = useState(false); // Track incorrect attempts

  const handleSubmit = () => {
    // Check if the answer is correct
    if (answer.trim().toLowerCase() === question.correctAnswer.toLowerCase()) {
      alert("Correct! Moving to the next challenge.");
      setAnswer(""); // Clear input field
      setHint(""); // Clear hint
      setAttempted(false); // Reset attempted state
      onSolve(); // Move to the next challenge
    } else {
      // Show hint on first wrong attempt
      if (!attempted) {
        setHint(question.hint || "No hint available"); // Show hint
        setAttempted(true); // Set attempted state to true
      }
      alert("Try again!");
    }
  };

  return (
    <div className="min-h-screen bg-blue-100 flex flex-col items-center justify-center text-center p-4">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">{question.text}</h2>
      <input
        type="text"
        className="mt-4 p-2 border rounded-md w-full sm:w-64 text-center"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Your answer here"
      />
      {hint && <p className="text-yellow-500 mt-4">{hint}</p>} {/* Display hint if available */}
      <button
        className="mt-4 bg-pink-500 text-white px-6 py-3 rounded-md w-full sm:w-auto hover:bg-pink-600 transition"
        onClick={handleSubmit}
      >
        Submit
      </button>
    </div>
  );
};

export default Challenge;
