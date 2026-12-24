import { useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';

const SURPRISES = [
  { emoji: '🍰', title: 'Cake emergency', message: 'The last slice has filed a noise complaint.' },
  { emoji: '🐸', title: 'Tiny frog CEO', message: 'It has approved a budget of exactly one fly.' },
  { emoji: '👽', title: 'Alien snack club', message: 'You are invited to a meeting about snacks. Bring napkins.' },
  { emoji: '🧦', title: 'Sock detective', message: 'Case closed: the other sock was never seen again.' },
  { emoji: '🤖', title: 'Robot hugs', message: 'Error 404: hug not found. Retrying with extra cuddles.' },
  { emoji: '🍭', title: 'Lollipop oracle', message: 'It predicts more candy and one extremely dramatic cake.' },
  { emoji: '🐙', title: 'Eight-armed hugger', message: 'Eight hugs at once. Please hold still for science.' },
  { emoji: '🪩', title: 'Disco ball of doom', message: 'It has declared war on boring Tuesdays.' },
];

const CONFETTI_COLORS = ['#f47f9b', '#ffbd69', '#b9a0f8', '#82d7c5', '#fff4df'];

export default function SurpriseBubbles() {
  const [revealed, setRevealed] = useState([]);
  const allRevealed = revealed.length === SURPRISES.length;

  const toggleSurprise = (index) => {
    const isRevealed = revealed.includes(index);
    setRevealed((current) => (
      isRevealed ? current.filter((item) => item !== index) : [...current, index]
    ));

    if (!isRevealed) {
      confetti({
        particleCount: 45,
        spread: 65,
        origin: { y: 0.6 },
        colors: CONFETTI_COLORS,
        disableForReducedMotion: true,
      });
    }
  };

  const toggleAll = () => {
    if (allRevealed) {
      setRevealed([]);
      return;
    }

    setRevealed(SURPRISES.map((_, index) => index));
    confetti({
      particleCount: 100,
      spread: 100,
      origin: { y: 0.55 },
      colors: CONFETTI_COLORS,
      disableForReducedMotion: true,
    });
  };

  return (
    <section className="surprise-bubbles-section section" id="surprises">
      <div className="surprise-bubbles-heading" data-reveal>
        <div>
          <span className="section-kicker">Hidden in plain sight</span>
          <h2>Tap a bubble.<br />It knows things.</h2>
          <p>Every bubble is hiding a tiny surprise. No spoilers, only questionable life choices.</p>
        </div>
        <button className="surprise-reveal-all" onClick={toggleAll}>
          <Sparkles size={17} /> {allRevealed ? 'Hide the bubbles' : 'Reveal every surprise'}
        </button>
      </div>

      <div className="surprise-bubble-grid" data-reveal>
        {SURPRISES.map((surprise, index) => {
          const isRevealed = revealed.includes(index);
          return (
            <button
              className={`surprise-bubble ${isRevealed ? 'is-revealed' : ''}`}
              key={surprise.title}
              onClick={() => toggleSurprise(index)}
              aria-expanded={isRevealed}
              aria-label={isRevealed ? `${surprise.title}: ${surprise.message}` : `Reveal hidden surprise ${index + 1}`}
            >
              <span className="surprise-bubble-emoji" aria-hidden="true">{isRevealed ? surprise.emoji : '?'}</span>
              <span className="surprise-bubble-title">{isRevealed ? surprise.title : 'Hidden surprise'}</span>
              <span className="surprise-bubble-message">
                {isRevealed ? surprise.message : 'Tap to reveal'}
              </span>
              <span className="surprise-bubble-spark" aria-hidden="true">✦</span>
            </button>
          );
        })}
      </div>
      <p className="surprise-bubble-status" aria-live="polite">
        {revealed.length} of {SURPRISES.length} surprises discovered · suspiciously excellent decisions
      </p>
    </section>
  );
}
