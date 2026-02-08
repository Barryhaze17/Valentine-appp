import { useState, useEffect } from "react";

export default function App() {
  const [screen, setScreen] = useState("question");
  const [noTextIndex, setNoTextIndex] = useState(0);
  const [showGoBackButton, setShowGoBackButton] = useState(false);
  const [confettiParticles, setConfettiParticles] = useState([]);
  const [showYouTube, setShowYouTube] = useState(false);

  const NO_STORY_TEXT = "No risk. No story.";
  const GO_BACK_BUTTON_TEXTS = [
    "Are you sure? 🥺",
    "Come on, just one chance 💗",
    "My heart says try again…",
    "One more click?",
  ];

  useEffect(() => {
    if (screen === "no" && noTextIndex < NO_STORY_TEXT.length) {
      const t = setTimeout(() => setNoTextIndex((i) => i + 1), 120);
      return () => clearTimeout(t);
    }

    if (
      screen === "no" &&
      noTextIndex === NO_STORY_TEXT.length &&
      !showGoBackButton
    ) {
      const t = setTimeout(() => setShowGoBackButton(true), 600);
      return () => clearTimeout(t);
    }
  }, [screen, noTextIndex, showGoBackButton]);

  // Yes butonuna basınca confetti ve YouTube aç
  const handleYes = () => {
    setScreen("yes");

    // Confetti
    const particles = Array.from({ length: 30 }).map(() => ({
      id: Math.random(),
      left: Math.random() * 100 + "%",
      color: ["#ec4899", "#fcd34d", "#8b5cf6", "#34d399"][
        Math.floor(Math.random() * 4)
      ],
      size: Math.random() * 10 + 6,
      delay: Math.random() * 1000,
    }));
    setConfettiParticles(particles);

    // YouTube player göster
    setShowYouTube(true);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #fbc2eb, #a18cd1)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Confetti */}
      {confettiParticles.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            width: p.size,
            height: p.size,
            background: p.color,
            top: "-10px",
            left: p.left,
            borderRadius: "50%",
            opacity: 0.9,
            animation: `fall 2s linear forwards`,
            animationDelay: `${p.delay}ms`,
          }}
        ></div>
      ))}

      <div
        style={{
          background: "white",
          padding: "40px 35px",
          borderRadius: 28,
          maxWidth: 420,
          width: "100%",
          textAlign: "center",
          boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
        }}
      >
        {screen === "question" && (
          <>
            <h1 style={{ fontSize: 36, marginBottom: 25 }}>
              Would you like to go on a date with me? 💘
            </h1>
            <p style={{ color: "#666", marginBottom: 30 }}></p>
            <div style={{ display: "flex", gap: 15, justifyContent: "center" }}>
              <button
                onClick={handleYes}
                style={{
                  padding: "14px 28px",
                  borderRadius: 999,
                  border: "none",
                  background: "#ec4899",
                  color: "white",
                  fontSize: 16,
                  cursor: "pointer",
                  boxShadow: "0 10px 20px rgba(236,72,153,0.4)",
                }}
              >
                Yes 💖
              </button>
              <button
                onClick={() => {
                  setScreen("no");
                  setNoTextIndex(0);
                  setShowGoBackButton(false);
                }}
                style={{
                  padding: "14px 28px",
                  borderRadius: 999,
                  border: "2px solid #ec4899",
                  background: "white",
                  color: "#ec4899",
                  fontSize: 16,
                  cursor: "pointer",
                }}
              >
                No 🙃
              </button>
            </div>
          </>
        )}

        {screen === "yes" && (
          <>
            <h2 style={{ fontSize: 30, marginBottom: 15 }}>
              I’m really happy you said yes 💕
            </h2>
            <p style={{ color: "#555", fontSize: 18, marginBottom: 20 }}>
              I promise lots of smiles, coffee, and good moments ☕✨ and a
              story even Romeo and Juliet feel jealous
            </p>

            {/* YouTube embed (8. saniyeden başlar) */}
            {showYouTube && (
              <div
                style={{
                  position: "relative",
                  paddingBottom: "56.25%",
                  height: 0,
                }}
              >
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/Nf9ZY0Tdu4E?start=8&autoplay=1&controls=0"
                  frameBorder="0"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  style={{ position: "absolute", top: 0, left: 0 }}
                ></iframe>
              </div>
            )}
          </>
        )}

        {screen === "no" && (
          <>
            <p
              style={{
                fontSize: 26,
                fontWeight: 500,
                minHeight: 40,
              }}
            >
              {NO_STORY_TEXT.substring(0, noTextIndex)}
            </p>
            {showGoBackButton && (
              <button
                onClick={() => setScreen("question")}
                style={{
                  marginTop: 30,
                  padding: "14px 30px",
                  borderRadius: 999,
                  border: "none",
                  background: "#8b5cf6",
                  color: "white",
                  fontSize: 16,
                  cursor: "pointer",
                  boxShadow: "0 10px 20px rgba(139,92,246,0.4)",
                }}
              >
                {
                  GO_BACK_BUTTON_TEXTS[
                    Math.floor(Math.random() * GO_BACK_BUTTON_TEXTS.length)
                  ]
                }
              </button>
            )}
          </>
        )}
      </div>

      {/* Basit CSS animasyonu */}
      <style>{`
        @keyframes fall {
          0% { transform: translateY(0px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
