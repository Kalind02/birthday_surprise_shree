import React, { useState } from "react";
import Greeting from "./pages/Greetings";
import Challenge from "./pages/Challenge";
import FinalReveal from "./pages/FinalReveal";

const App = () => {
  const [step, setStep] = useState(0);

  // Add hints to each question
  const questions = [
    { text: "Where did we first meet?", correctAnswer: "Anjoy", hint: "It’s similar to when we tell someone to have fun(enjoy)" },
    { text: "What’s my favorite dessert?", correctAnswer: "Gulabjamun", hint: "I have tasted it made by your hands." },
    { text: "What’s my favourite DESSERT?", correctAnswer: "Me", hint: "You know it very well my all time favourite dessert other than you just answered now! and also don't use a name just a 2 letter pronoun." },
  ];

  const nextStep = () => setStep(step + 1);

  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-400 to-pink-500 p-4">
      {step === 0 && <Greeting startAdventure={nextStep} />}
      {step > 0 && step <= questions.length && (
        <Challenge 
          question={questions[step - 1]} 
          onSolve={nextStep} 
        />
      )}
      {step > questions.length && <FinalReveal />}
    </div>
  );
};

export default App;
