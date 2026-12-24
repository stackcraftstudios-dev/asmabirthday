import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Gift,
  Heart,
  Moon,
  Music2,
  Pause,
  Send,
  Sparkles,
  Star,
  X,
  Flower2,
  WandSparkles,
} from 'lucide-react';

const CONFETTI_COLORS = ['#f47f9b', '#ffbd69', '#b9a0f8', '#82d7c5', '#fff4df'];

const REASONS = [
  { title: 'Your laugh', text: 'It makes ordinary days feel like something worth celebrating.' },
  { title: 'Your kindness', text: 'The way you care for people stays with me long after the moment is gone.' },
  { title: 'Your prayers', text: 'You pray for me, and that means more than I can easily say.' },
  { title: 'Our late-night chats', text: 'After twelve, the world gets quiet and we get to be ourselves.' },
  { title: 'Your smile', text: 'It turns a simple hello into a whole lot of happiness.' },
  { title: 'Your courage', text: 'I love the way you keep going, even when things feel hard.' },
  { title: 'Your dreams', text: 'I love cheering for all the things you want to become.' },
  { title: 'Your presence', text: 'You make me feel like I do not have to pretend.' },
  { title: 'Your sweetness', text: 'You make sweetness feel like a choice, not just a word.' },
  { title: 'Your heart', text: 'It is big, gentle, and entirely yours.' },
  { title: 'Our little adventures', text: 'Even the smallest moments feel different with you.' },
  { title: 'Your comfort', text: 'You know how to make a heavy day feel a little lighter.' },
  { title: 'Your personality', text: 'The little quirks you have are part of what I love.' },
  { title: 'Your loyalty', text: 'I love feeling chosen, and feeling like I get to choose you back.' },
  { title: 'Your future', text: 'I love imagining everything that is still waiting for you.' },
  { title: 'You, Asma', text: 'Not because you are perfect. Because you are you, and I am so lucky to know you.' },
];

const GIFT_MESSAGES = [
  'You are my favorite plot twist in the best possible way.',
  'I would choose you again, in every lifetime.',
  'You make the world feel a little more like home.',
  'Here is to all the little things still waiting for us.',
  'You are loved in the loud, quiet, everyday ways.',
  'My favorite hello. My favorite goodnight. My Asma.',
  'Warning: may cause excessive smiling and cake-based decisions.',
  'I would choose you again, even if you ate the last slice.',
];

const FUNNY_RESULTS = [
  'Result: Asma is 100% more charming than the control group.',
  'Observation: the cake has requested a transfer to a better bakery.',
  'Conclusion: late-night chats are not a bug. They are a feature.',
  'Statistically significant levels of smiling detected.',
  'Warning: do not leave this website unattended near a heart.',
  'The prayer-o-meter is functioning at full divine capacity.',
  'The cake has filed for emotional support.',
  'Clingsy has been added to the employee handbook.',
  'Warning: excessive gremlin energy detected nearby.',
];

const CLINGSY_MESSAGES = [
  'Clingsy has attached himself to this webpage. Please advise.',
  'Clingsy would like to formally request more cake.',
  'Clingsy is clinging to your cursor out of professional curiosity.',
  'Clingsy has filed a complaint about the lack of snacks.',
  'Clingsy says the candles are looking nervous.',
  'Clingsy would like to be carried everywhere. He brought a tiny backpack.',
  'Clingsy has hidden behind the wish jar. He is not sorry.',
  'Clingsy requests one extremely small nap on your keyboard.',
];

const STARS = Array.from({ length: 42 }, (_, index) => ({
  left: `${(index * 37 + 11) % 100}%`,
  top: `${(index * 61 + 7) % 100}%`,
  size: `${2 + (index % 3)}px`,
  delay: `${(index % 9) * 0.65}s`,
  duration: `${5 + (index % 5)}s`,
}));

function celebrate(big = false) {
  confetti({
    particleCount: big ? 150 : 75,
    spread: big ? 100 : 70,
    startVelocity: big ? 42 : 32,
    origin: { y: 0.72 },
    colors: CONFETTI_COLORS,
    disableForReducedMotion: true,
    scalar: big ? 1.1 : 0.85,
  });
}

function getSavedWish() {
  try {
    return window.localStorage.getItem('asma-birthday-wish') || '';
  } catch {
    return '';
  }
}

function getSavedReasons() {
  try {
    const saved = JSON.parse(window.localStorage.getItem('asma-read-reasons') || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function BirthdayCake({ litCandles, onToggleCandle }) {
  const candlePositions = [155, 202, 250, 298, 345];

  const handleKeyDown = (event, index) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onToggleCandle(index);
    }
  };

  return (
    <svg className="cake-svg" viewBox="0 0 500 500" role="img" aria-label="A pink birthday cake with five candles you can blow out">
      <defs>
        <linearGradient id="cake-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffc2cd" />
          <stop offset="100%" stopColor="#ed91aa" />
        </linearGradient>
        <linearGradient id="cake-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7a9ba" />
          <stop offset="100%" stopColor="#df7f9c" />
        </linearGradient>
        <radialGradient id="flame-glow">
          <stop offset="0%" stopColor="#ffd56a" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#ffd56a" stopOpacity="0" />
        </radialGradient>
        <pattern id="candle-stripe" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <rect width="12" height="12" fill="#f4a1b6" />
          <rect width="5" height="12" fill="#fff1e8" />
        </pattern>
        <filter id="cake-shadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#7d527e" floodOpacity="0.16" />
        </filter>
      </defs>

      <circle cx="250" cy="245" r="194" fill="#f2e8fa" />
      <circle cx="250" cy="245" r="174" fill="none" stroke="#ddc8ec" strokeWidth="2" strokeDasharray="3 12" strokeLinecap="round" />
      <path d="M49 266C22 176 107 70 203 55" fill="none" stroke="#d5bce8" strokeWidth="2" strokeLinecap="round" />
      <path d="M445 288c22-73-22-146-76-181" fill="none" stroke="#d5bce8" strokeWidth="2" strokeLinecap="round" />

      <g fill="#d6b5e8">
        <path d="M72 139l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
        <path d="M424 167l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
        <path d="M402 354l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
      </g>
      <g fill="#f2a5b8">
        <path d="M101 335l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
        <path d="M393 113l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
      </g>

      {candlePositions.map((x, index) => (
        <g
          key={x}
          transform={`translate(${x} 0)`}
          className={`svg-candle ${litCandles[index] ? 'is-lit' : 'is-out'}`}
          role="button"
          tabIndex={0}
          aria-label={`${litCandles[index] ? 'Blow out' : 'Light'} candle ${index + 1}`}
          onClick={() => onToggleCandle(index)}
          onKeyDown={(event) => handleKeyDown(event, index)}
        >
          <title>{litCandles[index] ? 'Blow out this candle' : 'Light this candle'}</title>
          <rect x="-20" y="137" width="40" height="137" fill="transparent" />
          {litCandles[index] && (
            <>
              <ellipse cx="0" cy="169" rx="28" ry="38" fill="url(#flame-glow)" />
              <path d="M0 145C-13 160-12 177 0 183C12 177 13 160 0 145Z" fill="#f5a623" />
              <path d="M0 157C-6 166-5 176 0 179C5 176 6 166 0 157Z" fill="#fff4b0" />
            </>
          )}
          <rect x="-7" y="174" width="14" height="96" rx="6" fill="url(#candle-stripe)" />
          <rect x="-7" y="174" width="14" height="96" rx="6" fill="none" stroke="#d77f99" strokeOpacity="0.35" />
        </g>
      ))}

      <g filter="url(#cake-shadow)">
        <ellipse cx="250" cy="407" rx="172" ry="22" fill="#bda4d1" opacity="0.28" />
        <rect x="78" y="393" width="344" height="16" rx="8" fill="#c9b0dc" />
        <rect x="94" y="250" width="312" height="145" rx="25" fill="url(#cake-body)" />
        <path d="M94 292H406V365C406 389 387 395 363 395H137C113 395 94 389 94 365Z" fill="url(#cake-side)" opacity="0.72" />
        <path
          d="M94 274C94 249 116 239 139 249C154 225 184 237 195 251C215 225 245 238 255 252C278 227 307 238 316 253C338 236 365 245 374 262C391 256 406 264 406 282V294H94Z"
          fill="#fff5e9"
        />
        <path d="M112 281v25c0 13 19 13 19 0v-23M166 281v18c0 13 19 13 19 0v-18M222 281v30c0 13 19 13 19 0v-30M278 281v20c0 13 19 13 19 0v-20M334 281v29c0 13 19 13 19 0v-29" fill="#fff5e9" />
        <path d="M119 344H381" stroke="#f8c4ce" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 15" />
        <path d="M250 337C232 320 211 335 218 351C224 365 250 378 250 378C250 378 276 365 282 351C289 335 268 320 250 337Z" fill="#fff0e7" opacity="0.9" />
        <circle cx="139" cy="326" r="5" fill="#fff0e7" opacity="0.8" />
        <circle cx="361" cy="326" r="5" fill="#fff0e7" opacity="0.8" />
      </g>

      <g transform="translate(103 385)">
        <circle cx="0" cy="-10" r="9" fill="#f4b2c2" />
        <circle cx="-10" cy="0" r="9" fill="#f4b2c2" />
        <circle cx="10" cy="0" r="9" fill="#f4b2c2" />
        <circle cx="0" cy="10" r="9" fill="#f4b2c2" />
        <circle cx="0" cy="0" r="6" fill="#ffd276" />
      </g>
      <g transform="translate(397 385)">
        <circle cx="0" cy="-10" r="9" fill="#c4b0eb" />
        <circle cx="-10" cy="0" r="9" fill="#c4b0eb" />
        <circle cx="10" cy="0" r="9" fill="#c4b0eb" />
        <circle cx="0" cy="10" r="9" fill="#c4b0eb" />
        <circle cx="0" cy="0" r="6" fill="#ffd276" />
      </g>
    </svg>
  );
}

function App() {
  const [litCandles, setLitCandles] = useState([true, true, true, true, true]);
  const [cakeComplete, setCakeComplete] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [giftIndex, setGiftIndex] = useState(0);
  const [openReason, setOpenReason] = useState(null);
  const [readReasons, setReadReasons] = useState(getSavedReasons);
  const [wish, setWish] = useState(getSavedWish);
  const [wishInput, setWishInput] = useState('');
  const [moonSecret, setMoonSecret] = useState(false);
  const [sillyMode, setSillyMode] = useState(false);
  const [funnyIndex, setFunnyIndex] = useState(0);
  const [clingsyIndex, setClingsyIndex] = useState(0);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);
  const audioContextRef = useRef(null);
  const musicTimerRef = useRef(null);
  const musicStepRef = useRef(0);

  const allCandlesOut = litCandles.every((lit) => !lit);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 3600);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openGift = () => setGiftOpen(true);

  const toggleSillyMode = () => {
    const next = !sillyMode;
    setSillyMode(next);
    notify(next ? 'Silly mode on. The cake has been warned.' : 'Serious mode restored. The cake is relieved.');
  };

  const runBirthdayTest = () => {
    setFunnyIndex((index) => (index + 1) % FUNNY_RESULTS.length);
    setSillyMode(true);
    celebrate();
    notify('Test complete. Asma remains unusually adorable.');
  };

  const boopClingsy = () => {
    setClingsyIndex((index) => (index + 1) % CLINGSY_MESSAGES.length);
    setSillyMode(true);
    celebrate();
    notify('Clingsy has been booped. He is now 10% more attached.');
  };

  const showReason = (index) => {
    setOpenReason(index);
    setReadReasons((previous) => {
      if (previous.includes(index)) return previous;
      const next = [...previous, index];
      try {
        window.localStorage.setItem('asma-read-reasons', JSON.stringify(next));
      } catch {
        // The notes still work when local storage is unavailable.
      }
      return next;
    });
  };

  const toggleCandle = (index) => {
    const next = litCandles.map((lit, candleIndex) => (candleIndex === index ? !lit : lit));
    setLitCandles(next);
    const finished = next.every((lit) => !lit);
    setCakeComplete(finished);
    if (finished && !allCandlesOut) {
      celebrate(true);
      notify('Make a wish, Asma. I have got you.');
    }
  };

  const saveWish = (event) => {
    event.preventDefault();
    const nextWish = wishInput.trim();
    if (!nextWish) {
      notify('Write a little wish first—it can be anything.');
      return;
    }
    setWish(nextWish);
    try {
      window.localStorage.setItem('asma-birthday-wish', nextWish);
    } catch {
      // The wish remains visible for this visit even without storage.
    }
    setWishInput('');
    celebrate();
    notify('Your wish is safely tucked into the jar.');
  };

  const stopMusic = () => {
    if (musicTimerRef.current) {
      window.clearInterval(musicTimerRef.current);
      musicTimerRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close().catch(() => {});
      audioContextRef.current = null;
    }
    setMusicPlaying(false);
  };

  const toggleMusic = async () => {
    if (musicPlaying) {
      stopMusic();
      return;
    }
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      notify('This browser cannot play the melody, but the surprises still work.');
      return;
    }
    try {
      const context = new AudioContext();
      audioContextRef.current = context;
      await context.resume();
      const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46];
      const playNote = () => {
        if (!audioContextRef.current || audioContextRef.current.state === 'closed') return;
        const now = context.currentTime;
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.value = notes[musicStepRef.current % notes.length];
        musicStepRef.current += 1;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.12, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(now);
        oscillator.stop(now + 0.5);
      };
      playNote();
      musicTimerRef.current = window.setInterval(playNote, 480);
      setMusicPlaying(true);
    } catch {
      stopMusic();
      notify('The melody took a little pause. Try tapping play once more.');
    }
  };

  useEffect(() => {
    return () => {
      window.clearTimeout(toastTimer.current);
      if (musicTimerRef.current) window.clearInterval(musicTimerRef.current);
      if (audioContextRef.current) audioContextRef.current.close().catch(() => {});
    };
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px' });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!giftOpen && openReason === null) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setGiftOpen(false);
        setOpenReason(null);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [giftOpen, openReason]);

  return (
    <div className={`site-shell ${sillyMode ? 'silly-mode' : ''}`}>
      <div className="animated-background" aria-hidden="true">
        <span className="background-blob background-blob-one" />
        <span className="background-blob background-blob-two" />
        <span className="background-blob background-blob-three" />
        <span className="background-star background-star-one">✦</span>
        <span className="background-star background-star-two">☾</span>
        <span className="background-star background-star-three">✧</span>
        <span className="background-star background-star-four">✦</span>
      </div>
      <div className="star-field" aria-hidden="true">
        {STARS.map((star, index) => (
          <span
            key={index}
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>

      <header className="topbar">
        <a className="brand" href="#top" aria-label="For Asma, back to the top">
          <span className="brand-mark">A</span>
          <span>for Asma</span>
        </a>
        <div className="header-actions">
          <button className={`sound-button ${musicPlaying ? 'is-playing' : ''}`} onClick={toggleMusic} aria-label={musicPlaying ? 'Pause the melody' : 'Play the melody'}>
            {musicPlaying ? <Pause size={16} /> : <Music2 size={16} />}
            <span>{musicPlaying ? 'Pause melody' : 'Play my melody'}</span>
          </button>
          <button className="gift-button" onClick={openGift}>
            <Gift size={17} />
            <span>A tiny surprise</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={15} /> 27 December · my favorite day</div>
            <h1>Happy birthday,<br /><em>my Asma.</em></h1>
            <p className="hero-description">I made you a little corner of the internet, filled with the things I love about you—and a few surprises I am not ready to give away just yet.</p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => scrollTo('reasons')}>
                Open my surprise <ArrowDown size={18} />
              </button>
              <button className="secondary-button" onClick={() => scrollTo('wish')}>
                Make a wish <Heart size={17} />
              </button>
              <button className={`silly-button ${sillyMode ? 'is-active' : ''}`} onClick={toggleSillyMode} aria-pressed={sillyMode}>
                <WandSparkles size={17} /> {sillyMode ? 'Serious mode' : 'Silly mode'}
              </button>
            </div>
            <div className="hero-footnote"><span className="tiny-heart">♥</span> A little something from me, to you.</div>
            {sillyMode && (
              <div className="silly-banner" role="status"><WandSparkles size={16} /> SILLY MODE ON · maximum cuteness, zero dignity</div>
            )}
          </div>

          <div className="hero-art">
            <div className="art-blob" aria-hidden="true" />
            <span className="doodle doodle-one" aria-hidden="true">✦</span>
            <span className="doodle doodle-two" aria-hidden="true">♡</span>
            <span className="doodle doodle-three" aria-hidden="true">✦</span>
            {sillyMode && (
              <div className="silly-emoji-layer" aria-hidden="true">
                <span className="silly-emoji silly-emoji-one">😂</span>
                <span className="silly-emoji silly-emoji-two">🍰</span>
                <span className="silly-emoji silly-emoji-three">🎉</span>
                <span className="silly-emoji silly-emoji-four">💛</span>
              </div>
            )}
            <BirthdayCake litCandles={litCandles} onToggleCandle={toggleCandle} />
            <button className="floating-gift" onClick={openGift} aria-label="Open a tiny surprise">
              <Gift size={21} />
              <span>tiny surprise</span>
            </button>
            <div className="art-sticker"><Heart size={14} fill="currentColor" /> made for you</div>
            <p className={`cake-hint ${allCandlesOut ? 'is-complete' : ''}`} aria-live="polite">
              {allCandlesOut ? 'Wish sent to the stars ✨' : 'psst… tap the candles'}
            </p>
            {cakeComplete && <div className="cake-confetti-note">You made a wish come true.</div>}
          </div>

          <button className="scroll-cue" onClick={() => scrollTo('story')}>
            <span>Scroll for a little something</span><ArrowDown size={16} />
          </button>
        </section>

        <section className="story-section section" id="story">
          <div className="section-heading centered-heading" data-reveal>
            <span className="section-kicker">A little note for you</span>
            <h2>You make the whole world<br />feel softer.</h2>
            <p>You pray for me. We talk every night after twelve. And somewhere between those late-night conversations and all the little things you do, you became my favorite person.</p>
          </div>
          <div className="memory-grid" data-reveal>
            <article className="memory-card memory-card-lavender">
              <div className="memory-icon"><Moon size={23} /></div>
              <span className="memory-label">After twelve</span>
              <h3>Our own little world</h3>
              <p>Our nightly chats feel like a secret place that only the two of us get to visit.</p>
              <span className="card-doodle" aria-hidden="true">✦</span>
            </article>
            <article className="memory-card memory-card-peach">
              <div className="memory-icon"><Heart size={23} /></div>
              <span className="memory-label">Your prayers</span>
              <h3>A kind of magic</h3>
              <p>The way you pray for me says so much about the kind of person you are.</p>
              <span className="card-doodle" aria-hidden="true">♡</span>
            </article>
            <article className="memory-card memory-card-mint">
              <div className="memory-icon"><Sparkles size={23} /></div>
              <span className="memory-label">Just being you</span>
              <h3>My favorite person</h3>
              <p>I love you in the big, obvious ways—and every little way I cannot put into words.</p>
              <span className="card-doodle" aria-hidden="true">✦</span>
            </article>
          </div>
          <div className="quote-strip" data-reveal>
            <span className="quote-mark">“</span>
            <p>You are my favorite hello and my hardest goodnight.</p>
            <Heart size={19} fill="currentColor" />
          </div>
        </section>

        <section className="reasons-section section" id="reasons">
          <div className="section-heading reasons-heading" data-reveal>
            <div>
              <span className="section-kicker">16 little reasons</span>
              <h2>Why I love you</h2>
              <p>I could write a whole book. For now, here are sixteen little pieces of my heart.</p>
            </div>
            <div className="reasons-progress" aria-live="polite">
              <span>{readReasons.length} of 16 opened</span>
              <div className="progress-track"><span style={{ width: `${(readReasons.length / 16) * 100}%` }} /></div>
            </div>
          </div>
          <div className="reasons-grid" data-reveal>
            {REASONS.map((reason, index) => (
              <button
                key={reason.title}
                className={`reason-card ${readReasons.includes(index) ? 'has-been-read' : ''}`}
                onClick={() => showReason(index)}
                aria-label={`Open reason ${index + 1}: ${reason.title}`}
              >
                <span className="reason-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="reason-title">{reason.title}</span>
                <span className="reason-action">{readReasons.includes(index) ? <Check size={16} /> : <Star size={16} />}</span>
              </button>
            ))}
          </div>
          <p className="explore-hint"><WandSparkles size={16} /> Tap any little star. There is a note waiting inside.</p>
        </section>

        <section className="report-section section" id="report">
          <div className="report-card" data-reveal>
            <div className="report-heading">
              <div>
                <span className="section-kicker">Highly scientific research</span>
                <h2>The Asma birthday report</h2>
                <p>Peer-reviewed by absolutely no one.</p>
              </div>
              <div className="report-stamp" aria-hidden="true">100%<span>cute</span></div>
            </div>
            <div className="report-stats">
              <div className="report-stat"><strong>100%</strong><span>cute-o-meter</span></div>
              <div className="report-stat"><strong>∞</strong><span>late-night chat energy</span></div>
              <div className="report-stat"><strong>{litCandles.filter((lit) => lit).length}/5</strong><span>candles still lit</span></div>
            </div>
            <div className="report-result" aria-live="polite">
              <Sparkles size={19} />
              <p key={funnyIndex}>{FUNNY_RESULTS[funnyIndex]}</p>
            </div>
            <button className="report-button" onClick={runBirthdayTest}>
              Run the tests again <WandSparkles size={17} />
            </button>
          </div>
        </section>

        <section className="clingsy-section section" id="clingsy">
          <div className="clingsy-card" data-reveal>
            <div className="clingsy-scene" aria-hidden="true">
              <span className="clingsy-spark clingsy-spark-one">✦</span>
              <span className="clingsy-spark clingsy-spark-two">✧</span>
              <svg className="clingsy-ghost" viewBox="0 0 180 200">
                <defs>
                  <linearGradient id="clingsy-gradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f4e8ff" />
                    <stop offset="100%" stopColor="#cbb9e8" />
                  </linearGradient>
                </defs>
                <path d="M25 176V84C25 36 52 10 90 10s65 26 65 74v92l-22-15-22 15-21-15-22 15-22-15-22 15z" fill="url(#clingsy-gradient)" stroke="#b7a2d2" strokeWidth="3" strokeLinejoin="round" />
                <path d="M25 105C5 105 5 135 25 135M155 105c20 0 20 30 0 30" fill="none" stroke="#b7a2d2" strokeWidth="8" strokeLinecap="round" />
                <ellipse cx="65" cy="83" rx="10" ry="15" fill="#594563" />
                <ellipse cx="115" cy="83" rx="10" ry="15" fill="#594563" />
                <circle cx="68" cy="78" r="3" fill="#fff" />
                <circle cx="118" cy="78" r="3" fill="#fff" />
                <path d="M75 117Q90 132 105 117" fill="none" stroke="#694e72" strokeWidth="5" strokeLinecap="round" />
                <ellipse cx="48" cy="108" rx="10" ry="5" fill="#e7a9c1" opacity="0.65" />
                <ellipse cx="132" cy="108" rx="10" ry="5" fill="#e7a9c1" opacity="0.65" />
                <path d="M90 35l5 10 10 5-10 5-5 10-5-10-10-5 10-5z" fill="#f4cf7a" />
              </svg>
              <span className="clingsy-shadow" />
            </div>
            <div className="clingsy-copy">
              <span className="section-kicker">A highly clingy little gremlin</span>
              <h2>Clingsy has moved in.</h2>
              <p>He has no personal space and a serious snack problem. Please do not encourage him.</p>
              <div className="clingsy-message" aria-live="polite">
                <p key={clingsyIndex}>{CLINGSY_MESSAGES[clingsyIndex]}</p>
              </div>
              <button className="clingsy-button" onClick={boopClingsy}>
                Boop Clingsy <WandSparkles size={17} />
              </button>
            </div>
          </div>
        </section>

        <section className="wish-section section" id="wish">
          <div className="wish-copy" data-reveal>
            <span className="section-kicker">A wish for your birthday</span>
            <h2>What do you<br />wish for?</h2>
            <p>Write it here and I will keep it safe in this little jar. No need to share it with anyone else.</p>
            <form className="wish-form" onSubmit={saveWish}>
              <label htmlFor="birthday-wish">Your birthday wish</label>
              <div className="wish-input-row">
                <input
                  id="birthday-wish"
                  value={wishInput}
                  onChange={(event) => setWishInput(event.target.value)}
                  placeholder="I wish you…"
                  maxLength={120}
                  autoComplete="off"
                />
                <button type="submit" aria-label="Save my wish"><Send size={19} /></button>
              </div>
              <span className="form-hint">{wish ? 'Want to change it? Write a new wish and save.' : 'A little wish, a little magic, a little you.'}</span>
            </form>
            {wish && (
              <div className="wish-saved"><Check size={16} /><span>Your wish is saved on this device.</span></div>
            )}
          </div>
          <div className="wish-jar-wrap" data-reveal>
            <div className="jar-sparkle jar-sparkle-one" aria-hidden="true">✦</div>
            <div className="jar-sparkle jar-sparkle-two" aria-hidden="true">✦</div>
            <div className="wish-jar" aria-label="A jar holding your birthday wish">
              <div className="jar-lid" />
              <div className="jar-glass">
                <div className="jar-shine" />
                <div className="jar-note jar-note-back">a little courage</div>
                <div className="jar-note jar-note-side">a little magic</div>
                <div className={`jar-note jar-note-main ${wish ? 'has-wish' : ''}`}>
                  <Heart size={18} fill="currentColor" />
                  <p>{wish ? `“${wish}”` : <>your wish<br />lives here</>}</p>
                </div>
              </div>
              <div className="jar-base" />
            </div>
            <span className="jar-caption">made to keep your wish safe</span>
          </div>
        </section>

        <section className="night-section section" id="night">
          <div className="night-copy" data-reveal>
            <span className="section-kicker light">A little after-hours secret</span>
            <h2>After twelve, the stars<br />keep our secrets.</h2>
            <p>You make prayers for me. I will always be grateful for that—and for every night we get to talk.</p>
            <button className="moon-button" onClick={() => setMoonSecret((visible) => !visible)}>
              <Moon size={18} />
              <span>{moonSecret ? 'Secret revealed' : 'There is a secret behind the moon'}</span>
            </button>
            {moonSecret && <p className="moon-secret">P.S. I love our late-night talks, too. Goodnight, my favorite person. 🌙</p>}
          </div>
          <div className="night-art" aria-hidden="true" data-reveal>
            <div className="night-orbit night-orbit-one" />
            <div className="night-orbit night-orbit-two" />
            <div className="big-moon"><Moon size={92} strokeWidth={1.2} /></div>
            <span className="night-star night-star-one">✦</span>
            <span className="night-star night-star-two">✦</span>
            <span className="night-star night-star-three">✦</span>
            <span className="night-heart">♡</span>
          </div>
        </section>

        <section className="final-section section">
          <div className="final-card" data-reveal>
            <div className="final-flower" aria-hidden="true"><Flower2 size={31} /></div>
            <span className="section-kicker">One last thing</span>
            <h2>I hope your birthday is<br />as lovely as you are.</h2>
            <p>Thank you for being you. Thank you for every prayer, every late-night chat, and every little smile.</p>
            <button className="primary-button" onClick={() => { setGiftIndex(GIFT_MESSAGES.length - 1); openGift(); }}>
              Open the last surprise <Gift size={18} />
            </button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#top"><span className="brand-mark">A</span><span>for Asma</span></a>
        <p>Made with love, late-night thoughts & a little bit of magic.</p>
        <span>27 December · always</span>
      </footer>

      {giftOpen && (
        <div className="modal-backdrop" onClick={() => setGiftOpen(false)}>
          <div className="modal gift-modal" role="dialog" aria-modal="true" aria-labelledby="gift-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setGiftOpen(false)} aria-label="Close surprise"><X size={20} /></button>
            <div className="gift-illustration" aria-hidden="true"><Gift size={45} /></div>
            <span className="modal-kicker">A tiny surprise for you</span>
            <h2 id="gift-title">For my favorite<br />person, always.</h2>
            <p className="gift-message">{GIFT_MESSAGES[giftIndex]}</p>
            <div className="gift-dots" aria-hidden="true">{GIFT_MESSAGES.map((_, index) => <span key={index} className={index === giftIndex ? 'active' : ''} />)}</div>
            <div className="modal-actions">
              <button className="text-button" onClick={() => setGiftOpen(false)}>Keep exploring</button>
              <button className="primary-button small" onClick={() => { setGiftIndex((index) => (index + 1) % GIFT_MESSAGES.length); celebrate(); }}>Another little surprise <ArrowRight size={17} /></button>
            </div>
          </div>
        </div>
      )}

      {openReason !== null && (
        <div className="modal-backdrop" onClick={() => setOpenReason(null)}>
          <div className="modal reason-modal" role="dialog" aria-modal="true" aria-labelledby="reason-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setOpenReason(null)} aria-label="Close reason"><X size={20} /></button>
            <div className="reason-modal-icon"><Sparkles size={27} /></div>
            <span className="modal-kicker">Little reason {String(openReason + 1).padStart(2, '0')}</span>
            <h2 id="reason-title">{REASONS[openReason].title}</h2>
            <p>{REASONS[openReason].text}</p>
            <div className="modal-heart"><Heart size={25} fill="currentColor" /></div>
            <div className="modal-actions">
              <button className="text-button" onClick={() => setOpenReason(null)}>Keep exploring</button>
              <button className="primary-button small" onClick={() => showReason((openReason + 1) % REASONS.length)}>Next reason <ArrowRight size={17} /></button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast" role="status"><Sparkles size={17} /><span>{toast}</span></div>}
    </div>
  );
}

export default App;
