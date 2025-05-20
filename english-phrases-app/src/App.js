import './App.css';
import PhraseCard from './PhraseCard';

function App() {
  const phrases = [
    { id: 1, text: "Good morning!", image: "images/good_morning.png" },
    { id: 2, text: "Good afternoon!", image: "images/good_afternoon.png" },
    { id: 3, text: "Good night!", image: "images/good_night.png" },
    { id: 4, text: "How are you?", image: "images/how_are_you.png" },
    { id: 5, text: "I'm fine, thank you.", image: "images/im_fine.png" },
    { id: 6, text: "Please.", image: "images/please.png" },
    { id: 7, text: "Thank you.", image: "images/thank_you.png" },
    { id: 8, text: "You're welcome.", image: "images/youre_welcome.png" },
    { id: 9, text: "Can you help me, please?", image: "images/can_you_help.png" },
    { id: 10, text: "I love you.", image: "images/i_love_you.png" },
  ];

  return (
    <div className="App-container">
      <header className="App-header">
        <h1>English Phrases</h1>
      </header>
      <div className="phrases-list">
        {phrases.map(phrase => (
          <PhraseCard
            key={phrase.id}
            phrase={phrase.text}
            imageSrc={phrase.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
