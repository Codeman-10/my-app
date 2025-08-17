import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders heading and button click works', () => {
  render(<App />);
  
  // heading
  expect(screen.getByText(/React \+ S3 Demo/i)).toBeInTheDocument();
  
  // button click
  const btn = screen.getByRole('button');
  fireEvent.click(btn);
  expect(btn).toHaveTextContent(/Count: 1/);
});
