import React, { useState } from 'react';
import './PhraseCard.css';

const PhraseCard = ({ front, back }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="scene">
      <div
        className={`card ${isFlipped ? 'is-flipped' : ''}`}
        onClick={handleFlip}
      >
        <div className="card__face card__face--front">
          <h2>{front}</h2>
        </div>
        <div className="card__face card__face--back">
          <h2>{back}</h2>
        </div>
      </div>
    </div>
  );
};

export default PhraseCard;
