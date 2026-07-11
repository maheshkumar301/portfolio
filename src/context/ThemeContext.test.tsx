import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ThemeProvider, useTheme } from './ThemeContext';
import React from 'react';

const TestComponent = () => {
  const { mode, toggleMode, theme } = useTheme();
  return (
    <div>
      <span data-testid="mode">{mode}</span>
      <span data-testid="theme">{theme.id}</span>
      <button onClick={toggleMode}>Toggle Mode</button>
    </div>
  );
};

describe('ThemeContext', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-mode');
  });

  it('provides default dark mode', () => {
    render(<ThemeProvider><TestComponent /></ThemeProvider>);
    expect(screen.getByTestId('mode').textContent).toBe('dark');
  });

  it('toggles mode and updates html attribute', () => {
    render(<ThemeProvider><TestComponent /></ThemeProvider>);
    
    const button = screen.getByText('Toggle Mode');
    
    // Initial state
    expect(document.documentElement.getAttribute('data-mode')).toBe('dark');
    
    // Click toggle
    fireEvent.click(button);
    
    expect(screen.getByTestId('mode').textContent).toBe('light');
    expect(document.documentElement.getAttribute('data-mode')).toBe('light');
  });

  it('loads theme from localStorage', () => {
    localStorage.setItem('portfolio-mode', 'light');
    render(<ThemeProvider><TestComponent /></ThemeProvider>);
    expect(screen.getByTestId('mode').textContent).toBe('light');
  });
});
