import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('Ex-003 Application', () => {
  it('renders studio evaluation dashboard header', () => {
    render(<App />);
    expect(screen.getByText(/Rigo Studio | Ex-003 Evaluation/i)).toBeInTheDocument();
  });

  it('renders dashboard status cards and tabs', () => {
    render(<App />);
    expect(screen.getByText(/System Health/i)).toBeInTheContext ? expect(screen.getByText(/System Health/i)).toBeInTheDocument() : expect(screen.getByText(/System Health/i)).toBeInTheDocument();
    expect(screen.getByText(/Active Services/i)).toBeInTheDocument();
  });
});
