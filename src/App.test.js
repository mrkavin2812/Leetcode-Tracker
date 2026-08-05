import { render, screen } from '@testing-library/react';
import App from './App';

test('renders welcome screen for new user', () => {
  localStorage.clear();
  render(<App />);
  const welcomeElement = screen.getByText(/Welcome to/i);
  expect(welcomeElement).toBeInTheDocument();
});
