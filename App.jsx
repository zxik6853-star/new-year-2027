import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Heart, Sparkles, Volume2, VolumeX, WandSparkles, Stars, PartyPopper, RotateCcw } from "lucide-react";

const wishes = [
  { title: "Happiness", icon: "☀️", color: "peach", line: "May your ordinary days be sprinkled with extraordinary joy." },
  { title: "Success", icon: "✦", color: "gold", line: "May your courage be bigger than your doubts, and your hard work find its moment." },
  { title: "Love", icon: "♡", color: "rose", line: "May you give love freely, receive it fully, and never forget how loved you are." },
  { title: "Health", icon: "🌿", color: "mint", line: "May you find strength in your body, calm in your mind, and rest when you need it." },
  { title: "New beginnings", icon: "🌅", color: "lavender", line: "May every fresh start remind you that your story is still becoming beautiful." },
  { title: "Peace", icon: "☾", color: "blue", line: "May you make room for quiet moments, gentle thoughts, and a little more breathing space." },
  { title: "Adventure", icon: "✈", color: "violet", line: "May you say yes to the places, people, and possibilities that make you feel alive." }
];

const randomWishes = [
  "May this be the year you surprise yourself in the best possible ways.",
  "Here's to brave beginnings, kind people, and stories worth telling.",
  "May your plans work out — and may the unexpected be even better.",
  "A little more laughter, a little less overthinking, and a lot of lovely moments.",
  "May you become proud of the life you're quietly building."
];

function Fireworks({ burst }) {
  const [sparks, setSparks] = useState([]);
  useEffect(() => {
    if (!burst) return;
    const id = `${Date.now()}-${Math.random()}`;
    setSparks(s => [...s, { id, x: burst.x, y: burst.y }]);
    const timer = setTimeout(() => setSparks(s => s.filter(p => p.id !== id)), 1500);
    return () => clearTimeout(timer);
  }, [burst]);
  return <div className="firework-layer" aria-hidden="true">
    {sparks.map(p => <div key={p.id} className="burst" style={{ left: `${p.x}px`, top: `${p.y}px` }}>
      {Array.from({ length: 18 }, (_, i) => <i key={i} style={{ "--a": `${i * 20}deg`, "--d": `${55 + (i % 4) * 18}px` }} />)}
    </div>)}
  </div>;
}

function App() {
  const [entered, setEntered] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [openWish, setOpenWish] = useState(null);
  const [random, setRandom] = useState("");
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [muted, setMuted] = useState(true);
  const [burst, setBurst] = useState(null);
  const [celebrated, setCelebrated] = useState(false);

  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const target = useMemo(() => new Date(2027, 0, 1, 0, 0, 0).getTime(), []);
  const remaining = Math.max(0, target - now);
  const parts = [
    ["Days", Math.floor(remaining / 86400000)],
    ["Hours", Math.floor((remaining / 3600000) % 24)],
    ["Minutes", Math.floor((remaining / 60000) % 60)],
    ["Seconds", Math.floor((remaining / 1000) % 60)]
  ];
  const isNewYear = remaining === 0;

  const pop = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setBurst({ x: e.clientX || rect.left + rect.width / 2, y: e.clientY || rect.top + rect.height / 2 });
  };
  const enter = (e) => { setEntered(true); pop(e); document.getElementById("home")?.scrollIntoView({ behavior: "smooth" }); };
  const generate = () => setRandom(randomWishes[Math.floor(Math.random() * randomWishes.length)]);
  const celebrate = () => { setCelebrated(true); setBurst({ x: window.innerWidth / 2, y: window.innerHeight * .35 }); };

  return <main onClick={(e) => {
    if (e.target === e.currentTarget) setBurst({ x: e.clientX, y: e.clientY });
  }}>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <div className="grain" />
    <Fireworks burst={burst} />
    <nav className="nav">
      <a href="#home" className="brand"><span className="brand-mark">✳</span> A NEW CHAPTER</a>
      <div className="nav-right"><a href="#wishes">The wishes</a><a href="#letter">A little surprise</a>
        <button className="sound-btn" onClick={() => setMuted(!muted)} aria-label={muted ? "Unmute sound" : "Mute sound"}>{muted ? <VolumeX size={17}/> : <Volume2 size={17}/>}<span>{muted ? "Sound off" : "Sound on"}</span></button>
      </div>
    </nav>

    <section className="hero" id="home">
      <div className="hero-stars"><span>✧</span><span>✦</span><span>·</span><span>✧</span><span>✦</span></div>
      <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="hero-content">
        <div className="eyebrow"><span className="eyebrow-line"/> A NOTE TO THE UNIVERSE <span className="eyebrow-line"/></div>
        <p className="hero-kicker">365 new days.</p>
        <h1>365 new <em>chances.</em></h1>
        <p className="hero-sub">Something beautiful is about to begin<span className="gold-dot">.</span></p>
        <button className="primary-btn" onClick={enter}>Enter 2027 <Sparkles size={17}/></button>
        <p className="micro-copy">TAKE A BREATH. MAKE A WISH. BEGIN AGAIN.</p>
      </motion.div>
      <a className="scroll-cue" href="#countdown"><span>SCROLL TO THE MAGIC</span><ArrowDown size={15}/></a>
      <div className="hero-year" aria-hidden="true">2027</div>
    </section>

    <section className="countdown-section section-wrap" id="countdown">
      <div className="section-label"><span>01 / THE MOMENT</span><span className="label-rule"/></div>
      <div className="countdown-heading">
        <div><p className="overline">A brand new chapter awaits</p><h2>The countdown<br/><em>to wonder.</em></h2></div>
        <p className="countdown-note">Every second is a chance to get a little closer to the life you imagine.</p>
      </div>
      <div className="timer">
        {parts.map(([label, value]) => <div className="time-unit" key={label}><div className="time-number">{String(value).padStart(2, "0")}</div><span>{label}</span></div>)}
      </div>
      <div className="timer-foot"><span className="live-dot"/> YOUR LOCAL TIMEZONE <span>·</span> JANUARY 1, 2027</div>
      {isNewYear && <motion.div initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} className="new-year-banner">HAPPY NEW YEAR 2027! 🎆</motion.div>}
    </section>

    <section className="wishes-section section-wrap" id="wishes">
      <div className="section-label"><span>02 / GOOD THINGS AHEAD</span><span className="label-rule"/></div>
      <div className="center-heading"><span className="tiny-star">✧</span><p className="overline">A pocketful of possibilities</p><h2>A little wish<br/><em>for you.</em> <span className="heart">♡</span></h2><p className="intro-copy">Pick a little reminder for the year ahead. There's something here with your name on it.</p></div>
      <div className="wish-grid">
        {wishes.map((w, i) => <motion.button whileHover={{ y: -7 }} whileTap={{ scale: .97 }} className={`wish-card ${w.color}`} key={w.title} onClick={() => setOpenWish(openWish === i ? null : i)}>
          <span className="wish-icon">{w.icon}</span><span className="wish-title">{w.title}</span><span className="wish-hint">{openWish === i ? "A wish for you" : "TAP TO UNWRAP"} <ArrowUpRight size={13}/></span>
          <AnimatePresence>{openWish === i && <motion.p className="wish-message" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>{w.line}</motion.p>}</AnimatePresence>
        </motion.button>)}
      </div>
      <div className="random-box"><div><span className="random-icon"><WandSparkles size={20}/></span><div><b>Need a sign from the universe?</b><p>Let the year send you a little message.</p></div></div><button className="outline-btn" onClick={generate}>Surprise me <Sparkles size={15}/></button>
        <AnimatePresence>{random && <motion.p className="random-result" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} key={random}>“{random}”</motion.p>}</AnimatePresence>
      </div>
    </section>

    <section className="memory-section">
      <div className="memory-orb"><span>2026</span><i>✧</i><b>2027</b></div>
      <div className="memory-copy"><p className="overline">03 / TURNING THE PAGE</p><h2>Thank you, 2026.<br/><em>Hello, 2027.</em></h2><p>Some moments made us smile, some made us stronger, and some taught us lessons we will carry forever. Here's to everything that awaits us.</p><button className="text-btn" onClick={celebrate}>Here's to what comes next <ArrowUpRight size={16}/></button></div>
      <div className="memory-decoration">ONWARD<br/>AND<br/>UPWARD<span>✦</span></div>
    </section>

    <section className="letter-section section-wrap" id="letter">
      <div className="section-label"><span>04 / JUST FOR YOU</span><span className="label-rule"/></div>
      <div className="letter-content"><span className="letter-spark">✧</span><p className="overline">A tiny surprise, wrapped with love</p><h2>Some words<br/>to take <em>with you.</em></h2>
        <button className={`envelope ${envelopeOpen ? "opened" : ""}`} onClick={() => setEnvelopeOpen(!envelopeOpen)} aria-label="Open your New Year letter">
          <span className="envelope-back"/><span className="envelope-paper"><span>Dear you,</span><br/>May you never be too busy chasing the future to notice the beautiful things happening right now. Keep showing up. Keep being kind. Keep believing that the best is yet to come.<br/><b>With love, the universe ♡</b></span><span className="envelope-front"/><span className="envelope-flap"/><span className="envelope-seal">✦</span>
        </button>
        <p className="envelope-caption">{envelopeOpen ? "A little reminder to keep close ♡" : "TAP THE ENVELOPE TO OPEN"}</p>
        <button className="surprise-btn" onClick={() => setEnvelopeOpen(!envelopeOpen)}>{envelopeOpen ? "Fold the letter" : "Open Your 2027 Surprise"} <Sparkles size={16}/></button>
      </div>
    </section>

    <section className="final-section">
      <div className="final-stars">✦　✧　·　✦　·　✧　✦</div>
      <p className="overline">A WISH, FROM THE HEART</p>
      <h2>May 2027 bring you<br/>everything your heart<br/>has been <em>waiting for.</em></h2>
      <p className="final-sub">New dreams. New memories. New beginnings.</p>
      <button className="celebrate-btn" onClick={celebrate}><PartyPopper size={18}/> Make it a celebration</button>
      {celebrated && <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="celebration-note">Here's to you, and all the magic ahead. ✨</motion.div>}
      <div className="final-title">HAPPY NEW YEAR <span>2027</span> <Heart size={25} fill="currentColor"/></div>
      <div className="footer-line"><span>MADE OF HOPE & A LITTLE MAGIC</span><span>SEE YOU IN THE STARS ✦</span></div>
    </section>
    <button className="reset-burst" onClick={() => setBurst(null)} title="Clear fireworks"><RotateCcw size={14}/></button>
  </main>;
}

export default App;