import React, { useEffect, useMemo, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, PartyPopper, Gift, Music2, CalendarDays, Sparkles, Camera, MessageSquareHeart, Star } from "lucide-react";

// 🎂 Aditi's 16th Birthday — made by Param
// Single-file React component. Uses TailwindCSS classes (no setup needed in Canvas preview).
// Tip: Export and drop this into any React/Vite app. It is self-contained.

export default function AditisBirthdaySite() {
  // Dates
  const started = useMemo(() => new Date("2023-06-05T00:00:00"), []);
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);

  const daysTogether = useMemo(() => {
    const ms = now.getTime() - started.getTime();
    return Math.floor(ms / (1000 * 60 * 60 * 24));
  }, [now, started]);

  const age = 16; // Turning 16 🎉

  // Local goodies (existing)
  const [openLetter, setOpenLetter] = useState(false);
  const [showMemories, setShowMemories] = useState(true);
  const [loveNotes, setLoveNotes] = useState(() => {
    try {
      const raw = localStorage.getItem("aditi_love_notes");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try { localStorage.setItem("aditi_love_notes", JSON.stringify(loveNotes)); } catch {}
  }, [loveNotes]);

  // removed quiz state (per your request)

  // ---- NEW FEATURES (countdown, compliments, playlist) ----

  // Countdown (4th Sept 2025)
  const computeTimeLeft = () => {
    const target = new Date("2025-09-04T00:00:00").getTime();
    const nowTs = new Date().getTime();
    const diff = target - nowTs;
    if (diff <= 0) return null;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { days, hours, minutes, seconds };
  };
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft());
  useEffect(() => {
    const iv = setInterval(() => setTimeLeft(computeTimeLeft()), 1000);
    return () => clearInterval(iv);
  }, []);

  // Compliment generator
  const compliments = [
    "You make the world brighter ✨",
    "Your smile is my favorite thing 😊",
    "You’re truly one of a kind 💖",
    "Everything feels better with you 💕",
    "You’re my safe place 🌸",
    "I fall for you a little more every day 💘",
  ];
  const [compliment, setCompliment] = useState("");
  const generateCompliment = () => {
    const c = compliments[Math.floor(Math.random() * compliments.length)];
    setCompliment(c);
  };

  // Playlist (using the exact filenames you uploaded)
  const playlist = [
    { title: "Lag Ja Gale Se Phir", src: "/Lag Ja Gale Se Phir - Woh Kaun Thi  (1964) 128 Kbps.mp3" },
    { title: "Abhi Na Jao Chhod Kar", src: "/Abhi Na Jao Chhod Kar Hum Dono 320 Kbps.mp3" },
    { title: "Pal Pal Dil Ke Paas", src: "/Pal Pal Dil Ke Pas Blackmail 320 Kbps.mp3" },
  ];
  const [currentSong, setCurrentSong] = useState(playlist[0].src);
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      // pause and replace source; do not autoplay
      audioRef.current.pause();
      audioRef.current.src = currentSong;
      audioRef.current.load();
    }
  }, [currentSong]);

  // Confetti bits (pure CSS)
  const Confetti = () => (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {[...Array(80)].map((_, i) => (
        <span
          key={i}
          className="absolute w-1.5 h-3 rounded-sm opacity-70 animate-fall"
          style={{
            left: Math.random() * 100 + "%",
            top: -10,
            transform: `rotate(${Math.random() * 360}deg)`
          }}
        />
      ))}
    </div>
  );

  // ---- render (keeps your design exactly, minus the removed quiz) ----
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-fuchsia-50 text-gray-900">
      <Confetti />

      {/* Top Bar */}
      <header className="sticky top-0 z-30 backdrop-blur bg-white/60 border-b border-pink-100">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-500" />
            <span className="font-semibold">Param ♥ Aditi</span>
          </div>
          <div className="text-sm text-gray-600 flex items-center gap-2">
            <CalendarDays className="w-4 h-4" />
            Together since 5 Jun 2023 · {daysTogether} days
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="max-w-5xl mx-auto px-4 py-16 md:py-24 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight"
          >
            HAPPY <span className="text-rose-600">{age}th</span> BIRTHDAYYY MY BABIEEEEEEE!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.15 } }}
            className="mt-4 text-lg md:text-xl text-gray-700"
          >
            From Param — your future husband aha . 💖
          </motion.p>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, transition: { delay: 0.25 } }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Badge icon={<PartyPopper className="w-4 h-4" />}>Birthday Queen</Badge>
            <Badge icon={<Sparkles className="w-4 h-4" />}>Shining at {age}</Badge>
            <Badge icon={<Heart className="w-4 h-4" />}>+{daysTogether} days of us</Badge>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.4 } }}
            className="mt-10"
          >
            <button
              onClick={() => setOpenLetter(true)}
              className="px-6 py-3 rounded-2xl bg-rose-600 text-white font-semibold shadow-lg hover:shadow-xl transition-shadow"
            >
              Open your birthday letter 💌
            </button>
          </motion.div>
        </div>
      </section>

      {/* Love Letter Modal */}
      <AnimatePresence>
        {openLetter && (
          <motion.div
            className="fixed inset-0 z-40 grid place-items-center bg-black/40 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="relative w-full max-w-2xl rounded-3xl bg-white shadow-2xl p-6 md:p-8"
            >
              <button
                onClick={() => setOpenLetter(false)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
                aria-label="Close"
              >
                ✕
              </button>
              <div className="flex items-center gap-2 mb-4">
                <MessageSquareHeart className="w-5 h-5 text-rose-600" />
                <h2 className="text-xl font-bold">A letter for Aditi</h2>
              </div>
              <p className="leading-7 text-gray-700">
                HAPPY BIRTHDAY MY LOVE, Youre the bestestestestttttttt person i knowwwww,aapke saath har ek second is my favoriteeeeee.Youre the most perfect,kind,lovely, sweetest person i have everrrrrrrrrr met, I hope your birthday is as special as you are babie.im soooooo in love with you and i always will be, i hope you always stay happy, mwaaaaaaaah Always yours — Param. 💖
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content Grid */}
      <main className="max-w-5xl mx-auto px-4 pb-24">
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {/* Memories */}
          <motion.section
            layout
            className="rounded-3xl bg-white shadow-sm border border-pink-100 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold flex items-center gap-2"><Camera className="w-5 h-5 text-rose-600"/> Memory Lane</h3>
              <button onClick={() => setShowMemories(v => !v)} className="text-sm text-rose-600 hover:underline">
                {showMemories ? "Hide" : "Show"}
              </button>
            </div>
            <AnimatePresence initial={false}>
              {showMemories && (
                <motion.ul
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-3"
                >
                  {[
                    { d: "Jun 2023", t: "The day it all began — 05/06/2023." },
                    { d: "December 2023", t: "Lohagarh, our first date, when every moment felt so special - 02/12/2023." },
                    { d: "April 2024", t: "HIAC, our first MUN together, 2 days that we wish never got over - 19/04/2024" },
                    { d: "November 2024", t: "Meraki, the day that we'll never forget. - 09/11/24 " },
                  ].map((m, i) => (
                    <li key={i} className="rounded-2xl border border-pink-100 p-4 hover:shadow-sm transition-shadow">
                      <div className="text-xs text-gray-500">{m.d}</div>
                      <div className="font-medium mt-0.5">{m.t}</div>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </motion.section>

          {/* Love Meter */}
          <motion.section className="rounded-3xl bg-white shadow-sm border border-pink-100 p-6">
            <h3 className="text-lg font-bold flex items-center gap-2"><Heart className="w-5 h-5 text-rose-600"/> Love Meter</h3>
            <p className="text-sm text-gray-600 mt-1">Slide to reveal how much Param loves Aditi.</p>
            <LoveMeter />
          </motion.section>

          {/* Wishes Wall */}
          <motion.section className="rounded-3xl bg-white shadow-sm border border-pink-100 p-6">
            <h3 className="text-lg font-bold flex items-center gap-2"><Gift className="w-5 h-5 text-rose-600"/> Birthday Wishes Wall</h3>
            <p className="text-sm text-gray-600 mt-1">Leave little sticky-notes for future-you to read back 📝</p>
            <WishesWall loveNotes={loveNotes} setLoveNotes={setLoveNotes} />
          </motion.section>

          {/* ---- REPLACED Playlist: songs you provided (cute button list) ---- */}
          <motion.section className="rounded-3xl bg-white shadow-sm border border-pink-100 p-6">
            <h3 className="text-lg font-bold flex items-center gap-2"><Music2 className="w-5 h-5 text-rose-600"/> songs that remind me of you &lt;3</h3>
            <p className="text-sm text-gray-600 mt-1">Click a song to load it — press play to listen.</p>

            <div className="mt-4 grid gap-3">
              {playlist.map((s) => (
                <button
                  key={s.src}
                  onClick={() => setCurrentSong(s.src)}
                  className={`w-full text-left px-4 py-2 rounded-xl transition-shadow border ${
                    currentSong === s.src ? "bg-rose-50 border-rose-200 shadow-inner ring-1 ring-rose-200" : "bg-white border-pink-100 hover:shadow"
                  }`}
                >
                  <div className="font-medium">{s.title}</div>
                  <div className="text-xs text-gray-400 mt-0.5">click to load</div>
                </button>
              ))}
            </div>

            <audio
              ref={audioRef}
              controls
              className="mt-4 w-full rounded-xl"
            >
              <source src={currentSong} type="audio/mpeg" />
              Your browser does not support the audio element.
            </audio>

            {/* Keep little plans below the playlist */}
            <ul className="list-disc ml-5 mt-4 space-y-1 text-gray-700">
              <li><span className="font-medium">Tiny plan #1:</span> Ice cream date soon; your pick, my treat.</li>
              <li><span className="font-medium">Tiny plan #2:</span> Photo walk + silly selfies challenge.</li>
              <li><span className="font-medium">Tiny plan #3:</span> Cozy movie night — your comfort film wins.</li>
            </ul>
          </motion.section>

          {/* ---- NEW: Countdown card ---- */}
          <motion.section className="rounded-3xl bg-white shadow-sm border border-pink-100 p-6">
            <h3 className="text-lg font-bold flex items-center gap-2"><CalendarDays className="w-5 h-5 text-rose-600"/> Time remaining in your birthday</h3>
            <div className="mt-3">
              {timeLeft ? (
                <div className="text-xl font-medium">
                  {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
                </div>
              ) : (
                <div className="text-lg font-medium">Happy Birthday, Aditi! 🎉</div>
              )}
            </div>
          </motion.section>

          {/* ---- NEW: Compliment Generator card ---- */}
          <motion.section className="rounded-3xl bg-white shadow-sm border border-pink-100 p-6">
            <h3 className="text-lg font-bold flex items-center gap-2"><Sparkles className="w-5 h-5 text-rose-600"/> A tiny compliment</h3>
            <p className="text-sm text-gray-600 mt-1">A little note for you — press the button for a surprise.</p>
            <div className="mt-4">
              <button
                onClick={generateCompliment}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white font-semibold hover:shadow"
              >
                Get a Compliment ✨
              </button>
              {compliment && <div className="mt-3 text-lg text-gray-800">{compliment}</div>}
            </div>
          </motion.section>

        </div>

        {/* Footer */}
        <footer className="text-center mt-12 text-sm text-gray-600">
          Made with ♥ by Param for Aditi · {daysTogether} days and counting
        </footer>
      </main>

      {/* Styles for confetti */}
      <style>{`
        @keyframes fall {
          0% {transform: translateY(-10vh) rotate(0deg);} 
          100% {transform: translateY(110vh) rotate(360deg);} 
        }
        .animate-fall { 
          animation: fall calc(6s + (var(--i, 0) * 0.1s)) linear infinite; 
          background: hsl(var(--h, 340) 90% 65%);
        }
        .animate-fall:nth-child(3n) { --h: 10; }
        .animate-fall:nth-child(4n) { --h: 280; }
        .animate-fall:nth-child(5n) { --h: 200; }
        .animate-fall:nth-child(6n) { --h: 45; }
      `}</style>
    </div>
  );
}

function Badge({ children, icon }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-sm">
      {icon} {children}
    </span>
  );
}

function LoveMeter() {
  const [val, setVal] = useState(80);
  return (
    <div className="mt-4">
      <input
        type="range"
        min={0}
        max={100}
        value={val}
        onChange={(e) => setVal(parseInt(e.target.value))}
        className="w-full accent-rose-600"
      />
      <div className="mt-2 flex items-center justify-between text-sm text-gray-600">
        <span>shy</span>
        <span>extra</span>
      </div>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${val}%` }}
        className="mt-3 h-3 rounded-full bg-rose-100 overflow-hidden"
      >
        <div className="h-full bg-rose-500" style={{ width: "100%", opacity: 0.25 }} />
      </motion.div>
      <div className="mt-3 flex items-center gap-2">
        <Heart className="w-5 h-5 text-rose-600"/>
        <span className="font-medium">Param → Aditi: {val}% (and growing)</span>
      </div>
    </div>
  );
}

function WishesWall({ loveNotes, setLoveNotes }) {
  const [note, setNote] = useState("");

  const add = () => {
    if (!note.trim()) return;
    setLoveNotes((prev) => [note.trim(), ...prev].slice(0, 12));
    setNote("");
  };
  const remove = (idx) => {
    setLoveNotes((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <div className="mt-3">
      <div className="flex items-center gap-2">
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Write a tiny wish, memory, or compliment..."
          className="flex-1 rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-300"
        />
        <button onClick={add} className="px-4 py-2 rounded-xl bg-rose-600 text-white font-semibold hover:shadow">
          Add
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-3">
        {loveNotes.length === 0 && (
          <div className="col-span-full text-sm text-gray-500">No notes yet — start the wall!</div>
        )}
        {loveNotes.map((n, i) => (
          <motion.div
            key={i}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="relative group rounded-2xl p-4 shadow-sm border bg-yellow-50 border-yellow-200"
          >
            <button
              onClick={() => remove(i)}
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-rose-600 text-white text-xs hidden group-hover:grid place-items-center"
              aria-label="Remove"
            >
              ✕
            </button>
            <p className="text-sm text-gray-800">{n}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
