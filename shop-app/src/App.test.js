import { render, screen } from '@testing-library/react';
import App from './App';

test('renders shop app', () => {
  render(<App />);
  const logoElement = screen.getByText(/ShopEasy/i);
  expect(logoElement).toBeInTheDocument();
});
