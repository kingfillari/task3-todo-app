import { render, screen } from '@testing-library/react';
import App from './App';

test('renders todo app header', () => {
  render(<App />);
  const headerElement = screen.getByText(/React Todo App/i);
  expect(headerElement).toBeInTheDocument();
});

test('renders Sailket Systems text', () => {
  render(<App />);
  const sailketText = screen.getByText(/Sailket Systems/i);
  expect(sailketText).toBeInTheDocument();
});