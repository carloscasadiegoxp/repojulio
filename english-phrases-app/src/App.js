import React, { useState, useEffect } from 'react';
import './App.css';
import PhraseCard from './PhraseCard';

function App() {
  // Step 3: Improve card content with translations
  const phrases = [
    { id: 1, english: "Good morning!", spanish: "¡Buenos días!" },
    { id: 2, english: "Good afternoon!", spanish: "¡Buenas tardes!" },
    { id: 3, english: "Good night!", spanish: "¡Buenas noches!" },
    { id: 4, english: "How are you?", spanish: "¿Cómo estás?" },
    { id: 5, english: "I'm fine, thank you.", spanish: "Estoy bien, gracias." },
    { id: 6, english: "Please.", spanish: "Por favor." },
    { id: 7, english: "Thank you.", spanish: "Gracias." },
    { id: 8, english: "You're welcome.", spanish: "De nada." },
    { id: 9, english: "Can you help me, please?", spanish: "¿Puedes ayudarme, por favor?" },
    { id: 10, english: "I love you.", spanish: "Te quiero." },
  ];

  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  const showNextCard = () => {
    const randomIndex = Math.floor(Math.random() * phrases.length);
    setCurrentCardIndex(randomIndex);
  };

  // Show the first card on initial render
  useEffect(() => {
    showNextCard();
  }, []);

  return (
    <div className="App-container">
      <header className="App-header">
        <h1>English Phrase Flashcards</h1>
        <p>Click the card to flip it!</p>
      </header>
      <div className="flashcard-container">
        <PhraseCard
          key={phrases[currentCardIndex].id}
          front={phrases[currentCardIndex].english}
          back={phrases[currentCardIndex].spanish}
        />
      </div>
      <button className="next-btn" onClick={showNextCard}>
        Next Phrase
      </button>
    </div>
  );
}

export default App;
