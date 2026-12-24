import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Gift } from 'lucide-react';

const GIFTS = [
  { name: 'Fluffy bunny', emoji: '🐰', message: 'A fluffy bunny has joined the birthday headquarters.' },
  { name: 'Mini cake', emoji: '🍰', message: 'A mini cake for a very important cake emergency.' },
  { name: 'Lucky star', emoji: '⭐', message: 'One lucky star, slightly used, extremely magical.' },
];

function FluffyBunny() {
  return (
    <svg className="fluffy-bunny" viewBox="0 0 220 250" role="img" aria-label="A fluffy pink bunny">
      <defs>
        <radialGradient id="bunny-fur" cx="35%" cy="25%" r="80%">
          <stop offset="0%" stopColor="#fff9fc" />
          <stop offset="65%" stopColor="#f2d4e5" />
          <stop offset="100%" stopColor="#d8b1cf" />
        </radialGradient>
        <linearGradient id="bunny-ear" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff4fa" />
          <stop offset="100%" stopColor="#e4b9d4" />
        </linearGradient>
      </defs>
      <ellipse cx="110" cy="229" rx="68" ry="13" fill="#b58ab7" opacity="0.18" />
      <g className="bunny-body">
        <g className="bunny-ear bunny-ear-left">
          <ellipse cx="73" cy="72" rx="23" ry="62" transform="rotate(-18 73 72)" fill="url(#bunny-ear)" />
          <ellipse cx="73" cy="72" rx="10" ry="43" transform="rotate(-18 73 72)" fill="#e7adc9" />
        </g>
        <g className="bunny-ear bunny-ear-right">
          <ellipse cx="147" cy="72" rx="23" ry="62" transform="rotate(18 147 72)" fill="url(#bunny-ear)" />
          <ellipse cx="147" cy="72" rx="10" ry="43" transform="rotate(18 147 72)" fill="#e7adc9" />
        </g>
        <ellipse cx="110" cy="166" rx="63" ry="65" fill="url(#bunny-fur)" />
        <ellipse cx="65" cy="205" rx="31" ry="19" fill="url(#bunny-fur)" />
        <ellipse cx="155" cy="205" rx="31" ry="19" fill="url(#bunny-fur)" />
        <circle cx="110" cy="108" r="59" fill="url(#bunny-fur)" />
        <g className="bunny-fluff" fill="#fff5fb">
          <circle cx="59" cy="90" r="15" />
          <circle cx="68" cy="67" r="16" />
          <circle cx="91" cy="53" r="16" />
          <circle cx="119" cy="51" r="16" />
          <circle cx="145" cy="64" r="16" />
          <circle cx="160" cy="88" r="15" />
        </g>
        <path d="M94 54l5-17 11 13 11-13 5 17" fill="#fff5fb" />
        <g className="bunny-eye">
          <ellipse cx="88" cy="103" rx="6" ry="9" fill="#5b4058" />
          <circle cx="90" cy="100" r="2" fill="#fff" />
        </g>
        <g className="bunny-eye">
          <ellipse cx="132" cy="103" rx="6" ry="9" fill="#5b4058" />
          <circle cx="134" cy="100" r="2" fill="#fff" />
        </g>
        <ellipse cx="110" cy="122" rx="7" ry="5" fill="#d88fa9" />
        <path d="M100 134Q110 142 120 134" fill="none" stroke="#8c5d78" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="72" cy="123" rx="11" ry="6" fill="#eaa6bf" opacity="0.65" />
        <ellipse cx="150" cy="123" rx="11" ry="6" fill="#eaa6bf" opacity="0.65" />
      </g>
    </svg>
  );
}

function GiftBoxArt() {
  return (
    <svg className="gift-box-art" viewBox="0 0 320 300" aria-hidden="true">
      <defs>
        <linearGradient id="gift-left" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e994b2" />
          <stop offset="100%" stopColor="#c87399" />
        </linearGradient>
        <linearGradient id="gift-right" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3b1c7" />
          <stop offset="100%" stopColor="#d88ca9" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="272" rx="112" ry="18" fill="#9c74a8" opacity="0.2" />
      <polygon points="55,115 170,65 265,110 150,165" fill="#a96487" />
      <polygon points="70,114 170,73 248,111 150,157" fill="#87516f" />
      <polygon points="55,115 150,165 150,265 55,215" fill="url(#gift-left)" stroke="#bd6f93" strokeWidth="2" />
      <polygon points="150,165 265,110 265,210 150,265" fill="url(#gift-right)" stroke="#c77f9f" strokeWidth="2" />
      <polygon points="120,148 150,165 150,265 120,248" fill="#f2cc7d" />
      <polygon points="150,165 180,151 180,251 150,265" fill="#f7d993" />
      <path d="M65 205L140 248" stroke="#f7c6d8" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
      <path d="M165 248L255 197" stroke="#ffd9e5" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

function GiftLidArt() {
  return (
    <svg className="gift-lid-art" viewBox="0 0 320 300" aria-hidden="true">
      <defs>
        <linearGradient id="gift-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffd5e2" />
          <stop offset="100%" stopColor="#e9a5c0" />
        </linearGradient>
      </defs>
      <polygon points="55,115 150,165 150,185 55,135" fill="#d98aa8" stroke="#bd6f93" strokeWidth="2" />
      <polygon points="150,165 265,110 265,130 150,185" fill="#e9a5c0" stroke="#c77f9f" strokeWidth="2" />
      <polygon points="55,115 170,65 265,110 150,165" fill="url(#gift-top)" stroke="#c77f9f" strokeWidth="2" />
      <polygon points="135,82 165,70 180,151 150,165" fill="#fff0c7" />
      <path d="M160 105c-28-35-60-22-38 3 14 16 38 5 38 5s24 11 38-5c22-25-10-38-38-3Z" fill="#f2a5bd" stroke="#d98aa8" strokeWidth="2" />
      <circle cx="160" cy="108" r="10" fill="#ffd5e2" />
    </svg>
  );
}

export default function GiftCorner() {
  const [selected, setSelected] = useState(0);
  const [opened, setOpened] = useState(false);
  const replayTimer = useRef(null);
  const gift = GIFTS[selected];

  useEffect(() => () => window.clearTimeout(replayTimer.current), []);

  const selectGift = (index) => {
    window.clearTimeout(replayTimer.current);
    setSelected(index);
    setOpened(false);
  };

  const openGift = () => {
    window.clearTimeout(replayTimer.current);
    if (opened) {
      setOpened(false);
      replayTimer.current = window.setTimeout(() => {
        setOpened(true);
        replayTimer.current = null;
      }, 140);
    } else {
      setOpened(true);
    }
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.65 },
      colors: ['#f47f9b', '#ffbd69', '#b9a0f8', '#82d7c5', '#fff4df'],
      disableForReducedMotion: true,
    });
  };

  return (
    <section className="gift-corner-section section" id="gift-corner">
      <div className="gift-corner-card" data-reveal>
        <div className="gift-corner-copy">
          <span className="section-kicker">3D little surprises</span>
          <h2>Pick a present.<br />Get a giggle.</h2>
          <p>These gifts are extremely real. Probably. Choose one and give it a little tap.</p>
          <div className="gift-picker" role="group" aria-label="Choose a 3D gift">
            {GIFTS.map((item, index) => (
              <button
                key={item.name}
                className={selected === index ? 'is-selected' : ''}
                onClick={() => selectGift(index)}
                aria-pressed={selected === index}
              >
                <span aria-hidden="true">{item.emoji}</span>
                <span>{item.name}</span>
              </button>
            ))}
          </div>
          <button className="open-3d-gift" onClick={openGift}>
            <Gift size={18} /> {opened ? 'Replay the surprise' : 'Open the 3D gift'}
          </button>
          <p className="gift-reveal-message" aria-live="polite">
            {opened ? gift.message : 'No wrapping skills required. Just enthusiasm.'}
          </p>
        </div>

        <div className={`gift-stage ${opened ? 'is-open' : ''}`}>
          <div className="gift-stage-glow" aria-hidden="true" />
          <div className="gift-reveal" key={selected} aria-hidden={!opened}>
            {selected === 0 ? <FluffyBunny /> : <div className="gift-emoji">{gift.emoji}</div>}
          </div>
          <div className="gift-box-3d">
            <div className="gift-box-spin">
              <GiftBoxArt />
              <GiftLidArt />
            </div>
          </div>
          <div className="gift-stage-shadow" aria-hidden="true" />
          <span className="gift-stage-spark gift-stage-spark-one" aria-hidden="true">✦</span>
          <span className="gift-stage-spark gift-stage-spark-two" aria-hidden="true">✧</span>
          <p className="gift-stage-hint">{opened ? 'Ta-da! A tiny surprise.' : 'psst… this one is 3D'}</p>
        </div>
      </div>
    </section>
  );
}
