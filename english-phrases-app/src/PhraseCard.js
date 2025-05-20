import React from 'react';
import './PhraseCard.css';

const PhraseCard = ({ phrase, imageSrc }) => {
  return (
    <div className="phrase-card">
      <h2>{phrase}</h2>
      <img src={imageSrc} alt="Image related to the phrase" />
    </div>
  );
};

export default PhraseCard;
