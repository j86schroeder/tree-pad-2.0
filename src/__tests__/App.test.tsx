import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import App from '../App.tsx';

describe('Tree Pad 2.0', () => {
  it('renders the application shell', () => {
    expect(render(<App />).container).toBeTruthy();
  });
});
