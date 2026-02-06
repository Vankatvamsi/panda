import React, { useState, useEffect } from "react";
import "./App.css";
import { motion } from "framer-motion";
import Confetti from "react-confetti";

function App() {

  const [step, setStep] = useState(0);
  const [text, setText] = useState("");
  const [noCount, setNoCount] = useState(0);

  const loveLetter =
    "✨ From the moment you came into my life, everything felt brighter 🌸 ... Every smile, every laugh, every little moment with you feels magical 💖🥺";

  const emotionalMessages = [
    "🥺 Are you sure...? My heart says you might change your mind 💕",
    "💗 Maybe think once more...? You mean so much to me 🌸",
    "✨ I promise I'll always try to make you smile 😊",
    "🥹 My heart is still hoping for a YES...",
    "💖 You are really special to me...",
    "😭 Okay... last time asking... please?"
  ];

  // typing effect
  useEffect(() => {
    if (step === 1) {
      let i = 0;
      const interval = setInterval(() => {
        setText(loveLetter.substring(0, i));
        i++;
        if (i > loveLetter.length) clearInterval(interval);
      }, 35);
    }
  }, [step]);

  const handleNo = () => {
    setNoCount(noCount + 1);
    setStep(5);
  };

  return (
    <div className="container">

      {/* PAGE 1 — INTRO */}
      {step === 0 && (
        <motion.div initial={{opacity:0}} animate={{opacity:1}}>
          <h1>Hi 😊🌸</h1>
          <p>I made something really special just for you 💌✨</p>
          <button onClick={()=>setStep(1)}>👉 Start Journey ❤️</button>
        </motion.div>
      )}

      {/* PAGE 2 — LOVE LETTER */}
      {step === 1 && (
        <motion.div initial={{opacity:0}} animate={{opacity:1}}>
          <h2>{text}</h2>
          <button onClick={()=>setStep(2)}>Next 👉</button>
        </motion.div>
      )}

      {/* PAGE 3 — SPECIAL MESSAGE */}
      {step === 2 && (
        <motion.div initial={{x:100}} animate={{x:0}}>
          <h1>🌸 You are truly special 💫</h1>
          <p>
            Your smile 😊, your kindness 💖, your presence ✨...  
            everything about you makes my world happier 🌈
          </p>
          <button onClick={()=>setStep(3)}>Continue 💕</button>
        </motion.div>
      )}

      {/* PAGE 4 — BUILDUP */}
      {step === 3 && (
        <motion.div initial={{scale:0.8}} animate={{scale:1}}>
          <h1>💭 And because of all this...</h1>
          <p>I want to ask you something from my heart 🥺❤️</p>
          <button onClick={()=>setStep(4)}>I'm Ready 👉</button>
        </motion.div>
      )}

      {/* PAGE 5 — QUESTION */}
      {step === 4 && (
        <>
          <h1>💖 Will you be my Valentine? 🌹✨</h1>
          <button className="yesBtn" onClick={()=>setStep(100)}>
            YES 😍❤️
          </button>
          <button className="noBtn" onClick={handleNo}>
            No 🥺
          </button>
        </>
      )}

      {/* EMOTIONAL NO PAGE */}
      {step === 5 && (
        <>
          <h1>
            {emotionalMessages[Math.min(noCount-1, emotionalMessages.length-1)]}
          </h1>

          <button className="yesBtn" onClick={()=>setStep(100)}>
            Okay YES ❤️🥰
          </button>

          {noCount < 6 && (
            <button className="noBtn" onClick={handleNo}>
              Still No 😢
            </button>
          )}
        </>
      )}

      {/* YES PAGE */}
      {step === 100 && (
        <>
          <Confetti />
          <h1>🎉❤️ You just made me the happiest person ever 🥰✨</h1>
          <p>Thank you for being part of my world 🌸💖</p>
        </>
      )}

    </div>
  );
}

export default App;
