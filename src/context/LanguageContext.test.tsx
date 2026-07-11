import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { LanguageProvider, useLanguage } from './LanguageContext';
import React from 'react';

const TestComponent = () => {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div>
      <span data-testid="lang">{language}</span>
      <span data-testid="translation">{t('nav.home')}</span>
      <button onClick={() => setLanguage('ta')}>Set Tamil</button>
      <button onClick={() => setLanguage('es')}>Set Spanish</button>
    </div>
  );
};

describe('LanguageContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('provides default english language', () => {
    render(<LanguageProvider><TestComponent /></LanguageProvider>);
    expect(screen.getByTestId('lang').textContent).toBe('en');
    expect(screen.getByTestId('translation').textContent).toBe('Home');
  });

  it('can switch language to tamil', () => {
    render(<LanguageProvider><TestComponent /></LanguageProvider>);
    fireEvent.click(screen.getByText('Set Tamil'));
    expect(screen.getByTestId('lang').textContent).toBe('ta');
    expect(screen.getByTestId('translation').textContent).toBe('முகப்பு');
  });

  it('can switch language to spanish', () => {
    render(<LanguageProvider><TestComponent /></LanguageProvider>);
    fireEvent.click(screen.getByText('Set Spanish'));
    expect(screen.getByTestId('lang').textContent).toBe('es');
    expect(screen.getByTestId('translation').textContent).toBe('Inicio');
  });

  it('persists language selection to localStorage', () => {
    render(<LanguageProvider><TestComponent /></LanguageProvider>);
    fireEvent.click(screen.getByText('Set Tamil'));
    expect(localStorage.getItem('language')).toBe('ta');
  });
});
