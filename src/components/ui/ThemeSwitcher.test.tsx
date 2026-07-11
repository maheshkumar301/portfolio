import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ThemeSwitcher } from './ThemeSwitcher';
import { ThemeProvider } from '../../context/ThemeContext';
import React from 'react';

describe('ThemeSwitcher Component', () => {
  it('renders the theme toggle button', () => {
    render(
      <ThemeProvider>
        <ThemeSwitcher />
      </ThemeProvider>
    );
    expect(screen.getByLabelText('Theme Settings')).toBeInTheDocument();
  });

  it('toggles mode when clicked without crashing', () => {
    render(
      <ThemeProvider>
        <ThemeSwitcher />
      </ThemeProvider>
    );
    const button = screen.getByLabelText('Theme Settings');
    fireEvent.click(button);
  });
});
