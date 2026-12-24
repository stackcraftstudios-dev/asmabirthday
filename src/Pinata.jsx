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
  'Candy avalanche detected. Please remain emotionally prepared.',
  'The donkey has released its candy reserves.',
  'Candy count: concerning. Vibes: immaculate.',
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

export default function Pinata() {
  const [burst, setBurst] = useState(0);

  const releaseCandy = () => {
    setBurst((value) => value + 1);
    confetti({
      particleCount: 120,
      spread: 110,
      startVelocity: 38,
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
          <p>A donkey-shaped piñata with enough candy to become a food group. Tap it and prepare for a small avalanche.</p>
          <button className="pinata-button" onClick={releaseCandy}>
            <Sparkles size={18} /> {burst ? 'More candy, please' : 'Tap for candy chaos'}
          </button>
          <p className="pinata-message" aria-live="polite">
            {burst ? PINATA_MESSAGES[(burst - 1) % PINATA_MESSAGES.length] : 'The piñata is feeling suspiciously full.'}
          </p>
          <span className="pinata-badge">🍬 candy count: probably too high</span>
        </div>

        <div className={`pinata-stage ${burst ? 'has-burst' : ''}`}>
          <div className="pinata-stage-glow" aria-hidden="true" />
          <div className={`pinata-character ${burst ? 'is-bursting' : ''}`} key={burst}>
            <PinataDonkey />
          </div>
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
          {burst > 0 && (
            <div className="pinata-candy-shower" key={`shower-${burst}`} aria-hidden="true">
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
          <p className="pinata-hint">{burst ? 'Candy everywhere. Normal.' : 'psst… give the donkey a tap'}</p>
        </div>
      </div>
    </section>
  );
}
