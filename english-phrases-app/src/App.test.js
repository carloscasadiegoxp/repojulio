import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  test('renders App component without crashing', () => {
    render(<App />);
    // Check if the main header is present
    expect(screen.getByText(/English Phrases/i)).toBeInTheDocument();
  });

  test('renders the list of phrases', () => {
    render(<App />);
    // Check for the presence of one of the default phrases
    expect(screen.getByText("Good morning!")).toBeInTheDocument();
    
    // Optionally, check for multiple phrase cards by class name
    // This requires PhraseCard to have 'phrase-card' class and to be rendered.
    // Note: This might be brittle if the PhraseCard component's structure changes.
    // A more robust approach would be to check for multiple distinct phrases
    // or use data-testid attributes.
    const phraseCards = screen.getAllByText(/Good morning!|How are you?|See you later!|Good afternoon!|Good night!|I'm fine, thank you.|Please.|Thank you.|You're welcome.|Can you help me, please?|I love you./i);
    expect(phraseCards.length).toBeGreaterThan(0);
  });
});
