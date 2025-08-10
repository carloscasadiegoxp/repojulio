import { render, screen } from '@testing-library/react';
import PhraseCard from './PhraseCard';

describe('PhraseCard', () => {
  const testProps = {
    phrase: "Hello World",
    imageSrc: "images/test_image.png"
  };

  test('renders the phrase and image correctly', () => {
    render(<PhraseCard {...testProps} />);

    // Check if the phrase text is present
    expect(screen.getByText(testProps.phrase)).toBeInTheDocument();

    // Check if the image is rendered with correct src and alt attributes
    const imageElement = screen.getByRole('img');
    expect(imageElement).toBeInTheDocument();
    expect(imageElement).toHaveAttribute('src', testProps.imageSrc);
    expect(imageElement).toHaveAttribute('alt', 'Image related to the phrase');
  });
});
