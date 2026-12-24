import { useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';

const CANDY_PILE = [
  ['🍬', '2%', '18%', '-20deg'],
  ['🍭', '15%', '42%', '18deg'],
  ['🍫', '28%', '12%', '-12deg'],
  ['🍩', '40%', '35%', '22deg'],
  ['🍪', '52%', '10%', '-18deg'],
  ['🧁', '64%', '32%', '14deg'],
  ['🍬', '76%', '12%', '-24deg'],
  ['🍭', '88%', '38%', '20deg'],
  ['🍫', '10%', '4%', '12deg'],
  ['🍩', '35%', '2%', '-16deg'],
  ['🍪', '58%', '3%', '18deg'],
  ['🧁', '82%', '2%', '-12deg'],
  ['🍬', '48%', '48%', '16deg'],
  ['🍭', '70%', '52%', '-18deg'],
].map(([emoji, left, bottom, rotate]) => ({ emoji, left, bottom, rotate }));

const CANDY_SHOWER = [
  ['🍬', '-150px', '-110px', '-35deg'],
  ['🍭', '-105px', '-150px', '28deg'],
  ['🍫', '-40px', '-175px', '-22deg'],
  ['🍩', '35px', '-165px', '42deg'],
  ['🍪', '110px', '-140px', '-30deg'],
  ['🧁', '165px', '-90px', '25deg'],
  ['🍬', '180px', '-20px', '-42deg'],
  ['🍭', '155px', '55px', '36deg'],
  ['🍫', '105px', '105px', '-28deg'],
  ['🍩', '35px', '135px', '22deg'],
  ['🍪', '-45px', '145px', '-38deg'],
  ['🧁', '-120px', '120px', '32deg'],
  ['🍬', '-175px', '60px', '-24deg'],
  ['🍭', '-185px', '-15px', '40deg'],
  ['🍫', '-80px', '-40px', '-32deg'],
  ['🍩', '80px', '-50px', '26deg'],
  ['🍪', '0px', '80px', '-20deg'],
  ['🧁', '-30px', '-90px', '38deg'],
  ['🍬', '125px', '15px', '-30deg'],
  ['🍭', '-125px', '15px', '24deg'],
].map(([emoji, x, y, rotate], index) => ({
  emoji,
  x,
  y,
  rotate,
  delay: `${index * 35}ms`,
}));

const PINATA_MESSAGES = [
  'The piñata is feeling suspiciously full.',
  'BONK! One hit down. The donkey is wobbling.',
  'BONK! One more and we find out what is inside.',
  'POP! Candy avalanche detected. Please remain emotionally prepared.',
];

function PinataDonkey() {
  return (
    <svg className="pinata-donkey" viewBox="0 0 360 360" role="img" aria-label="A colorful donkey piñata hanging from a rope">
      <title>A colorful donkey piñata</title>
      <defs>
        <pattern id="pinata-body-pattern" width="42" height="42" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
          <rect width="42" height="42" fill="#f7c948" />
          <rect width="14" height="42" fill="#f47f9b" />
          <rect x="14" width="14" height="42" fill="#82d7c5" />
          <rect x="28" width="14" height="42" fill="#b9a0f8" />
        </pattern>
        <pattern id="pinata-head-pattern" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)">
          <rect width="34" height="34" fill="#ffd5e2" />
          <rect width="11" height="34" fill="#f7c948" />
          <rect x="11" width="11" height="34" fill="#82d7c5" />
          <rect x="22" width="12" height="34" fill="#b9a0f8" />
        </pattern>
      </defs>
      <path d="M180 0C176 22 184 45 180 72" fill="none" stroke="#8b6a58" strokeWidth="5" strokeLinecap="round" />
      <g className="pinata-swing">
        <circle cx="180" cy="72" r="9" fill="#8b6a58" />
        <path d="M94 176C58 153 48 193 72 211C82 218 91 211 86 202" fill="none" stroke="#ef7fa4" strokeWidth="12" strokeLinecap="round" />
        <ellipse cx="78" cy="211" rx="14" ry="20" fill="#f7c948" transform="rotate(-25 78 211)" />
        <path d="M125 215L116 282" stroke="#82d7c5" strokeWidth="26" strokeLinecap="round" />
        <path d="M157 225L153 291" stroke="#f7c948" strokeWidth="26" strokeLinecap="round" />
        <path d="M205 220L213 284" stroke="#f47f9b" strokeWidth="26" strokeLinecap="round" />
        <path d="M232 205L244 267" stroke="#b9a0f8" strokeWidth="26" strokeLinecap="round" />
        <ellipse cx="116" cy="284" rx="17" ry="10" fill="#593e65" />
        <ellipse cx="153" cy="293" rx="17" ry="10" fill="#593e65" />
        <ellipse cx="213" cy="286" rx="17" ry="10" fill="#593e65" />
        <ellipse cx="244" cy="269" rx="17" ry="10" fill="#593e65" />
        <ellipse cx="170" cy="185" rx="88" ry="58" fill="url(#pinata-body-pattern)" stroke="#8e5b91" strokeWidth="3" />
        <path d="M105 211v28M130 226v28M155 234v28M180 235v28M205 230v28M230 218v28" fill="none" stroke="#fff0c7" strokeWidth="6" strokeLinecap="round" />
        <path d="M112 215v23M137 229v23M162 236v23M187 236v23M212 229v23M237 215v23" fill="none" stroke="#f47f9b" strokeWidth="3" strokeLinecap="round" />
        <path d="M145 165l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2Z" fill="#fff0c7" opacity="0.9" />
        <ellipse cx="247" cy="59" rx="13" ry="39" fill="#f7c948" stroke="#8e5b91" strokeWidth="3" transform="rotate(-20 247 59)" />
        <ellipse cx="247" cy="59" rx="6" ry="25" fill="#f47f9b" transform="rotate(-20 247 59)" />
        <ellipse cx="278" cy="54" rx="13" ry="39" fill="#82d7c5" stroke="#8e5b91" strokeWidth="3" transform="rotate(15 278 54)" />
        <ellipse cx="278" cy="54" rx="6" ry="25" fill="#fff0c7" transform="rotate(15 278 54)" />
        <path d="M218 151C224 119 239 96 260 88L289 128C267 143 254 166 250 195Z" fill="url(#pinata-head-pattern)" stroke="#8e5b91" strokeWidth="3" />
        <ellipse cx="270" cy="115" rx="48" ry="35" fill="url(#pinata-head-pattern)" stroke="#8e5b91" strokeWidth="3" transform="rotate(12 270 115)" />
        <path d="M239 91l-7 22 15-8 2 20 12-17" fill="#f7c948" stroke="#8e5b91" strokeWidth="2" strokeLinejoin="round" />
        <ellipse cx="302" cy="127" rx="29" ry="21" fill="#ffd5e2" stroke="#8e5b91" strokeWidth="3" />
        <circle cx="275" cy="104" r="7" fill="#593e65" />
        <circle cx="277" cy="102" r="2" fill="#fff" />
        <circle cx="305" cy="126" r="3" fill="#8e5b91" />
        <circle cx="315" cy="127" r="3" fill="#8e5b91" />
        <path d="M292 139Q303 146 314 137" fill="none" stroke="#8e5b91" strokeWidth="3" strokeLinecap="round" />
        <path d="M229 153l-8 18 15-5 3 18 10-20" fill="#f47f9b" stroke="#8e5b91" strokeWidth="2" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

function PinataBat() {
  return (
    <svg className="pinata-bat" viewBox="0 0 160 160" aria-hidden="true">
      <defs>
        <linearGradient id="pinata-bat-wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe29a" />
          <stop offset="55%" stopColor="#eeb16f" />
          <stop offset="100%" stopColor="#c77c58" />
        </linearGradient>
      </defs>
      <path d="M30 139L82 82" stroke="#754b3e" strokeWidth="20" strokeLinecap="round" />
      <path d="M30 139L82 82" stroke="#b87958" strokeWidth="12" strokeLinecap="round" />
      <path d="M39 128l12 10M51 115l12 10M63 102l12 10" stroke="#754b3e" strokeWidth="4" strokeLinecap="round" />
      <path d="M75 82C50 65 45 35 65 18C85 1 120 12 132 35C144 58 126 82 103 91Z" fill="url(#pinata-bat-wood)" stroke="#8b5a4a" strokeWidth="4" strokeLinejoin="round" />
      <path d="M72 70C60 48 72 30 91 25" fill="none" stroke="#fff0c7" strokeWidth="7" strokeLinecap="round" opacity="0.65" />
      <circle cx="112" cy="40" r="5" fill="#c77c58" opacity="0.65" />
    </svg>
  );
}

export default function Pinata() {
  const [hits, setHits] = useState(0);
  const [burstCount, setBurstCount] = useState(0);
  const [swing, setSwing] = useState(0);
  const popped = hits >= 3;
  const remainingHits = 3 - hits;

  const hitPinata = () => {
    if (popped) {
      setHits(0);
      setBurstCount(0);
      setSwing((value) => value + 1);
      return;
    }

    const nextHits = hits + 1;
    setHits(nextHits);
    setSwing((value) => value + 1);
    if (nextHits === 3) setBurstCount((value) => value + 1);

    confetti({
      particleCount: nextHits === 3 ? 150 : 30,
      spread: nextHits === 3 ? 110 : 55,
      startVelocity: nextHits === 3 ? 42 : 28,
      origin: { y: 0.55 },
      colors: ['#f47f9b', '#ffbd69', '#b9a0f8', '#82d7c5', '#fff4df'],
      disableForReducedMotion: true,
    });
  };

  return (
    <section className="pinata-section section" id="pinata">
      <div className="pinata-card" data-reveal>
        <div className="pinata-copy">
          <span className="section-kicker">Candy-based party planning</span>
          <h2>Piñata,<br />please.</h2>
          <p>Three bat hits. One extremely dramatic candy avalanche. The donkey has agreed to all of this.</p>
          <button className="pinata-button" onClick={hitPinata}>
            <Sparkles size={18} /> {popped ? 'Refill the piñata' : hits === 0 ? 'Swing the bat' : `Swing again · ${remainingHits} to go`}
          </button>
          <p className="pinata-message" aria-live="polite">{PINATA_MESSAGES[hits]}</p>
          <span className="pinata-badge">🍬 {hits}/3 bonks · candy count: probably too high</span>
        </div>

        <div className={`pinata-stage ${popped ? 'has-burst' : ''} ${hits > 0 ? 'has-hits' : ''}`}>
          <div className="pinata-stage-glow" aria-hidden="true" />
          <div className={`pinata-character ${hits > 0 && !popped ? 'is-hit' : ''} ${popped ? 'is-popped' : ''}`} key={hits}>
            <PinataDonkey />
          </div>
          <div className={`pinata-bat-wrap ${swing > 0 ? 'is-swinging' : ''}`} key={swing} aria-hidden="true">
            <PinataBat />
          </div>
          {hits > 0 && <span className="pinata-impact" key={`impact-${swing}`} aria-hidden="true">{popped ? 'POP!' : 'BONK!'}</span>}
          <div className="pinata-candy-pile" aria-hidden="true">
            {CANDY_PILE.map((candy, index) => (
              <span
                className="pinata-pile-candy"
                key={`${candy.emoji}-${index}`}
                style={{
                  left: candy.left,
                  bottom: candy.bottom,
                  '--pile-rotate': candy.rotate,
                  animationDelay: `${index * -0.18}s`,
                }}
              >
                {candy.emoji}
              </span>
            ))}
          </div>
          {popped && (
            <div className="pinata-candy-shower" key={`shower-${burstCount}`} aria-hidden="true">
              {CANDY_SHOWER.map((candy, index) => (
                <span
                  className="pinata-shower-candy"
                  key={`${candy.emoji}-${index}`}
                  style={{
                    '--candy-x': candy.x,
                    '--candy-y': candy.y,
                    '--candy-rotate': candy.rotate,
                    animationDelay: candy.delay,
                  }}
                >
                  {candy.emoji}
                </span>
              ))}
            </div>
          )}
          <span className="pinata-spark pinata-spark-one" aria-hidden="true">✦</span>
          <span className="pinata-spark pinata-spark-two" aria-hidden="true">✧</span>
          <p className="pinata-hint">
            {popped ? 'Candy everywhere. Normal.' : hits === 0 ? 'psst… the bat is ready' : `${remainingHits} hit${remainingHits === 1 ? '' : 's'} until pop`}
          </p>
        </div>
      </div>
    </section>
  );
}
