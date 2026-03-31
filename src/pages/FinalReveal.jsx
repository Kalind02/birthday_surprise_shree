import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";

// Modal component
const Modal = ({ onClose }) => (
  <div className="modal-overlay fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex justify-center items-center z-50">
    <div className="modal-content bg-white p-6 rounded-lg w-11/12 sm:w-96">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Special Message for You 💖</h2>
      <div className="modal-message text-gray-800">
        <p className="blacktext">To Shree (majhi sundar RANI),</p>
        <p className="blacktext">
          Happy Birthday, my love! 💖 Today is a celebration of you — the most amazing, loving, and beautiful soul I’ve ever known. Words will never be enough to describe how much you mean to me. You’re not just my girlfriend; you are my best friend, my confidant, my happiness, and my home. I am so incredibly lucky to have you by my side, and each day with you feels like a blessing I will forever cherish.
        </p>
        <p className="blacktext">
          You light up my life in ways I never knew possible. Your laughter, your smile, the way you care for everyone around you, especially me — it fills my heart with so much warmth and joy. You’re my greatest gift, my everything. I can’t imagine a life without you, and I don’t ever want to. You make the ordinary feel extraordinary, and you make me want to be a better person every day.
        </p>
        <p className="blacktext">
          But my love, I know I haven’t always been perfect. Sometimes, in my actions or words, I may have hurt you, even if I didn’t mean to. I’m deeply sorry for those moments. Please know that I never intend to hurt you in any way. You deserve nothing but love, kindness, and respect, and I vow to always do my best to make you feel valued, understood, and cherished. I’m still learning, growing, and becoming a better partner, but I hope you’ll always be patient with me as I strive to do better for you, for us.
        </p>
        <p className="blacktext">
          On your special day, I just want to remind you of how amazing you are. You deserve all the happiness, love, and dreams coming your way — not just today, but every single day. Thank you for loving me, for trusting me, and for sharing your beautiful heart with me.
        </p>
        <p className="blacktext">
          I promise to keep making memories with you, to laugh with you, to support you through everything life throws at us, and to always be there for you no matter what. You are truly one of a kind, and I will spend my life making sure you know how loved you are.
        </p>
        <p className="blacktext">
          Here’s to more birthdays together, more adventures, more laughter, and a lifetime of happiness. Happy Birthday, my love! 💕 I love you more than words could ever express.
        </p>
        <p className="blacktext">
          Forever yours,<br />
          KAY
        </p>
      </div>
      <button
        onClick={onClose}
        className="mt-4 bg-pink-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-pink-600"
      >
        Close
      </button>
    </div>
  </div>
);

const FinalReveal = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Load and play the song
    const audio = new Audio("/assets/birthday-song.mp3"); // Replace with the correct path
    audio.loop = true; // Enable looping for continuous playback
    audio.play();

    // Clean up the audio when the component unmounts
    return () => {
      audio.pause();
      audio.currentTime = 0; // Reset playback
    };
  }, []);

  // Function to open the modal
  const openModal = () => setIsModalOpen(true);

  // Function to close the modal
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-600 to-pink-500 relative overflow-hidden text-white px-4">
      <Confetti width={window.innerWidth} height={window.innerHeight} />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
        className="text-center"
      >
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">🎉 Surprise! 🎉</h1>
        <p className="text-lg sm:text-xl mb-8">
          Happy Birthday, my love! You are the most special part of my life. 💖
        </p>
        <motion.img
          src="/assets/special-moment.jpeg" // Replace with your image path
          alt="Special moment"
          className="rounded-lg shadow-lg max-w-full sm:max-w-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        />
        <motion.div
          className="mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <p className="text-lg sm:text-xl">This song is just for you. 🎵</p>
        </motion.div>
        {/* Button to trigger modal */}
        <button
          className="mt-6 bg-pink-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-pink-600 transition"
          onClick={openModal}
        >
          Open Special Message
        </button>
      </motion.div>

      {/* Render modal if it's open */}
      {isModalOpen && <Modal onClose={closeModal} />}
    </div>
  );
};

export default FinalReveal;
