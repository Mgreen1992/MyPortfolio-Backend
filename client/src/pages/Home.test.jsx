import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, afterEach } from 'vitest';
import Home from './Home';

afterEach(() => {
  cleanup();
});

describe('Home Page Unit Tests', () => {
  it('renders the welcome heading and mission statement', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    );

    const welcomeHeading = screen.getByRole('heading', { name: /Welcome to My Portfolio/i });
    expect(welcomeHeading).toBeTruthy();

    const missionHeading = screen.getByRole('heading', { name: /Mission Statement/i });
    expect(missionHeading).toBeTruthy();
  });

  it('renders the "Learn More About Me" button and handles click', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    );

    const ctaButton = screen.getByRole('button', { name: /Learn More About Me/i });
    expect(ctaButton).toBeTruthy();

    fireEvent.click(ctaButton);
    expect(window.location.pathname).toBe('/about');
  });
});

