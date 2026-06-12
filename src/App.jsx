import { useState, useRef, useEffect } from "react";
import music from "./assets/music.mp3";
import bgVideo from "./assets/background.mp4";

function App() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  // ===== SHARED =====
  const [friend, setFriend] = useState("");
  const [memory, setMemory] = useState("");

  // ===== CAPSULE SYSTEM =====
  const [message, setMessage] = useState("");
  const [unlockTime, setUnlockTime] = useState("");
  const [saved, setSaved] = useState(null);
  const [unlocked, setUnlocked] = useState(false);

  // ===== AI SYSTEM =====
  const [mood, setMood] = useState("nostalgic");
  const [generated, setGenerated] = useState("");

  const memories = [
    "That time we got lost on the way to the beach.",
    "Our late-night talks about the future.",
    "The day we decided to start this project!"
  ];

  // ===== MUSIC =====
  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(console.error);
      setIsPlaying(true);
    }
  };

  const startMusic = () => {
    audioRef.current?.play().catch(() => {});
    setIsPlaying(true);
  };

  // ===== CAPSULE =====
  const handleCreate = () => {
    if (!friend || !message || !unlockTime) return;
    setSaved({ friend, message, unlockTime });
  };

  useEffect(() => {
    if (!saved) return;

    const interval = setInterval(() => {
      if (new Date() >= new Date(saved.unlockTime)) {
        setUnlocked(true);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [saved]);

  // ===== AI GENERATOR =====
  const generateMessage = () => {
    if (!friend) return;

    const templates = {
      nostalgic: [
        `Hey ${friend}, I just remembered all our old memories...`,
        `Sometimes I sit and think about us, ${friend}…`,
        `No matter where life takes us, I’ll remember us, ${friend}.`
      ],
      funny: [
        `Yo ${friend}, we were actually chaos 😂`,
        `${friend}, I still laugh at our madness lol.`,
        `Nobody replaces our weird energy 😂`
      ],
      emotional: [
        `${friend}, you mattered more than you know.`,
        `Even distance can’t erase you, ${friend}.`,
        `I appreciate you, ${friend}.`
      ],
      motivational: [
        `${friend}, you're stronger than you think.`,
        `Keep going, ${friend}. Your story matters.`,
        `${friend}, don’t stop now.`
      ]
    };

    const pool = templates[mood];
    const pick = pool[Math.floor(Math.random() * pool.length)];

    setGenerated(`${pick}\n\n💭 Memory: ${memory}`);
  };

  return (
    <div className="relative min-h-screen text-white overflow-hidden">

      {/* BACKGROUND VIDEO */}
      <video
        className="absolute w-full h-full object-cover -z-20"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={bgVideo} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/60 -z-10" />

      {/* AUDIO */}
      <audio ref={audioRef} src={music} loop />

      {/* MUSIC BUTTON */}
      <button
        onClick={toggleMusic}
        className="absolute top-4 right-4 z-50 px-4 py-2 border rounded bg-white/10 backdrop-blur hover:scale-105 transition"
      >
        {isPlaying ? "🔈 Mute" : "🔊 Music"}
      </button>

      {/* CONTENT */}
      <div className="relative z-10 p-6">

        {!hasStarted ? (
          <div className="text-center mt-24">
            <h1 className="text-4xl glitch">Welcome to Friendship AI Universe</h1>
            <p className="mt-4 text-lg opacity-80">Connect. Share. Grow — one friend at a time.</p>

            <button
              onClick={() => {
                setHasStarted(true);
                startMusic();
              }}
              className="mt-6 px-6 py-3 bg-white/10 border rounded hover:scale-105 transition"
            >
              Enter Experience ✨
            </button>

            <div className="mt-8 space-y-2 opacity-80">
              {memories.map((m, i) => (
                <p key={i} className="animate-pulse">
                  ✨ {m}
                </p>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-10">

            {/* CAPSULE */}
            <div className="max-w-md mx-auto p-4 bg-white/10 backdrop-blur rounded-xl animate-pulse">

              {!saved ? (
                <>
                  <h2 className="text-xl mb-3">💌 Friendship Capsule</h2>

                  <input
                    className="w-full p-2 mb-2 bg-black/40 border rounded"
                    placeholder="Friend name"
                    value={friend}
                    onChange={(e) => setFriend(e.target.value)}
                  />

                  <textarea
                    className="w-full p-2 mb-2 bg-black/40 border rounded"
                    placeholder="Write message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />

                  <input
                    type="datetime-local"
                    className="w-full p-2 mb-3 bg-black/40 border rounded"
                    value={unlockTime}
                    onChange={(e) => setUnlockTime(e.target.value)}
                  />

                  <button
                    onClick={handleCreate}
                    className="w-full py-2 bg-white/20 border rounded hover:scale-105"
                  >
                    Create Capsule ✨
                  </button>
                </>
              ) : (
                <div className="text-center">
                  {!unlocked ? (
                    <h3 className="animate-pulse">⏳ Locked in time...</h3>
                  ) : (
                    <>
                      <h2 className="text-xl">❤️ Dear {saved.friend}</h2>
                      <p className="mt-2">{saved.message}</p>
                      <div className="text-2xl mt-3">💖💖💖</div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* AI GENERATOR */}
            <div className="max-w-md mx-auto p-4 bg-white/10 backdrop-blur rounded-xl">

              <h2 className="text-xl mb-3">🤖 AI Friendship Generator</h2>

              <input
                className="w-full p-2 mb-2 bg-black/40 border rounded"
                placeholder="Friend name"
                value={friend}
                onChange={(e) => setFriend(e.target.value)}
              />

              <select
                className="w-full p-2 mb-2 bg-black/40 border rounded"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
              >
                <option value="nostalgic">Nostalgic</option>
                <option value="funny">Funny</option>
                <option value="emotional">Emotional</option>
                <option value="motivational">Motivational</option>
              </select>

              <input
                className="w-full p-2 mb-3 bg-black/40 border rounded"
                placeholder="Memory..."
                value={memory}
                onChange={(e) => setMemory(e.target.value)}
              />

              <button
                onClick={generateMessage}
                className="w-full py-2 bg-white/20 border rounded hover:scale-105"
              >
                Generate AI Message ✨
              </button>

              {generated && (
                <p className="mt-3 p-3 bg-white/10 rounded whitespace-pre-line animate-pulse">
                  {generated}
                </p>
              )}
            </div>

          </div>
        )}
      </div>

      {/* GLITCH */}
      <style>{`
        .glitch {
          animation: glitch 2s infinite;
        }

        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(2px, -2px); }
          60% { transform: translate(-1px, 1px); }
          80% { transform: translate(1px, -1px); }
          100% { transform: translate(0); }
        }
      `}</style>

    </div>
  );
}

export default App;