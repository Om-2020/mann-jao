import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Heart, Sparkles, RotateCcw } from 'lucide-react';
import './style.css';

const roseEmojis = ['🌹', '🌹', '🌹', '💐', '🌺', '❤️', '✨', '🌷'];
const makeRose = (id, index = 0) => ({ id, left: 3 + Math.random() * 94, size: 28 + Math.random() * 54, delay: Math.random() * 1.2, duration: 5 + Math.random() * 4, rotate: -35 + Math.random() * 70, emoji: roseEmojis[index % roseEmojis.length] });

function App() {
  const [opened, setOpened] = useState(false);
  const [roses, setRoses] = useState([]);
  const [again, setAgain] = useState(0);
  const reduceMotion = useReducedMotion();
  const backgroundRoses = useMemo(() => Array.from({ length: 18 }, (_, i) => ({ id: `bg-${i}`, left: `${(i * 17 + 5) % 100}%`, top: `${(i * 29 + 3) % 100}%`, size: 22 + (i % 5) * 12, delay: (i % 7) * .45, duration: 8 + (i % 5) * 2 })), []);

  useEffect(() => {
    if (!opened || reduceMotion) return;
    const timer = window.setInterval(() => setRoses(current => [...current.slice(-55), makeRose(`${Date.now()}-${Math.random()}`, Math.floor(Math.random() * roseEmojis.length))]), 240);
    return () => window.clearInterval(timer);
  }, [opened, reduceMotion, again]);

  const openSurprise = () => {
    setOpened(true);
    setAgain(value => value + 1);
    setRoses(current => [...current, ...Array.from({ length: 65 }, (_, i) => makeRose(`burst-${Date.now()}-${i}`, i))]);
  };
  const reset = () => { setOpened(false); setRoses([]); };

  return <main className="page">
    <div className="photo-backdrop" /><div className="backdrop-shade" />
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <div className="star-field" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <motion.span key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%` }} animate={reduceMotion ? {} : { opacity: [.2, 1, .25], scale: [.65, 1.3, .65], rotate: [0, 90, 180] }} transition={{ duration: 2.5 + (i % 4), repeat: Infinity, delay: (i % 8) * .25 }}>✦</motion.span>)}</div>
    <div className="background-roses" aria-hidden="true">{backgroundRoses.map(rose => <motion.span key={rose.id} className="background-rose" style={{ left: rose.left, top: rose.top, fontSize: rose.size }} animate={reduceMotion ? {} : { y: [0, -22, 0], rotate: [-12, 12, -12], opacity: [.16, .38, .16] }} transition={{ duration: rose.duration, repeat: Infinity, delay: rose.delay, ease: 'easeInOut' }}>🌹</motion.span>)}</div>
    <AnimatePresence>{roses.map(rose => <motion.span key={rose.id} className="flying-rose" style={{ left: `${rose.left}%`, fontSize: rose.size }} initial={{ y: '110vh', opacity: 0, rotate: rose.rotate, scale: .25 }} animate={{ y: '-115vh', opacity: [0, 1, 1, 0], rotate: rose.rotate + 360, scale: [.25, 1.2, .9] }} exit={{ opacity: 0 }} transition={{ duration: rose.duration, delay: rose.delay, ease: 'easeOut' }}>{rose.emoji}</motion.span>)}</AnimatePresence>

    <motion.section className={`card ${opened ? 'is-open' : ''}`} initial={{ opacity: 0, y: 55, scale: .88 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .9, type: 'spring', stiffness: 85, damping: 16 }}>
      <div className="topline"><Heart size={13} fill="currentColor" /> A LITTLE MESSAGE FOR YOU <Heart size={13} fill="currentColor" /></div>
      <motion.div className="photo-wrap" animate={reduceMotion ? {} : { y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
        <motion.div className="photo-glow" animate={reduceMotion ? {} : { rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }} />
        <div className="photo-ring"><img className="portrait" src="/crush.jpg" alt="Your special person" /></div>
        <motion.div className="photo-sticker" animate={reduceMotion ? {} : { scale: [1, 1.22, 1], rotate: [-12, 12, -12] }} transition={{ duration: 2.2, repeat: Infinity }}>🌹</motion.div>
        <motion.span className="mini-heart heart-one" animate={{ y: [-4, -18, -4], opacity: [.4, 1, .4] }} transition={{ duration: 2.4, repeat: Infinity }}>💗</motion.span>
        <motion.span className="mini-heart heart-two" animate={{ y: [0, -15, 0], opacity: [.3, 1, .3] }} transition={{ duration: 2.8, repeat: Infinity, delay: .6 }}>✨</motion.span>
      </motion.div>
      <div className="copy">
        <motion.p className="eyebrow" animate={reduceMotion ? {} : { letterSpacing: ['3px', '4.5px', '3px'] }} transition={{ duration: 3, repeat: Infinity }}>JUST ONE LITTLE REQUEST</motion.p>
        <AnimatePresence mode="wait"><motion.div key={opened ? 'opened' : 'closed'} initial={{ opacity: 0, y: 18, filter: 'blur(7px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .55 }}>
          <h1>{opened ? <>Look at all these roses<br /><em>just for you!</em></> : <>Hey you,<br /><em>can we talk?</em></>}</h1>
          <p className="message">{opened ? 'Ab toh maan jaao na yrr… itni saari roses sirf tumhare liye! 🥺❤️' : 'I brought a little surprise, just to make your day a little more beautiful.'}</p>
        </motion.div></AnimatePresence>
        {!opened ? <motion.button className="surprise-btn" onClick={openSurprise} whileHover={{ scale: 1.07, y: -4 }} whileTap={{ scale: .94 }}><Sparkles size={19} /> Open your surprise <span>→</span></motion.button> :
          <motion.div className="big-rose-garden" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: .09 } } }}>{['🌹','🌹','🌹','🌹','🌹','🌹','🌹'].map((rose, i) => <motion.span key={i} variants={{ hidden: { opacity: 0, scale: 0, y: 35, rotate: -40 }, show: { opacity: 1, scale: 1, y: 0, rotate: 0, transition: { type: 'spring', stiffness: 220, damping: 12 } } }} animate={reduceMotion ? {} : { y: [0, -9, 0], rotate: [0, i % 2 ? 7 : -7, 0] }} transition={{ duration: 2.3 + i * .12, repeat: Infinity, ease: 'easeInOut' }}>{rose}</motion.span>)}</motion.div>}
        <p className="signature">{opened ? 'A whole garden, just for your smile' : 'P.S. There is something waiting for you'} <Heart size={15} fill="currentColor" /></p>
        {opened && <motion.button className="again-btn" onClick={reset} whileHover={{ scale: 1.05 }} whileTap={{ scale: .95 }}><RotateCcw size={13} /> Watch the surprise again</motion.button>}
      </div>
      <div className="card-footer"><span>MADE WITH A LITTLE COURAGE</span><span>♡</span><span>AND LOTS OF ROSES</span></div>
    </motion.section>
    <motion.p className="bottom-note" animate={reduceMotion ? {} : { opacity: [.5, 1, .5] }} transition={{ duration: 3, repeat: Infinity }}>A small surprise, from someone who hopes you smile. ✨</motion.p>
    <div className="corner-rose corner-left" aria-hidden="true">🌹</div><div className="corner-rose corner-right" aria-hidden="true">🌹</div>
  </main>;
}

createRoot(document.getElementById('root')).render(<App />);
