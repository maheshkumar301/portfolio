import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { Contact } from './Contact';
import { LanguageProvider } from '../../context/LanguageContext';
import React from 'react';

// Mock window.location
Object.defineProperty(window, 'location', {
  value: { href: '' },
  writable: true
});

describe('Contact Component', () => {
  beforeEach(() => {
    window.location.href = '';
  });

  it('renders form fields with correct translations', () => {
    render(
      <LanguageProvider>
        <Contact />
      </LanguageProvider>
    );
    expect(screen.getByPlaceholderText('Your Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Your Email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Your Message')).toBeInTheDocument();
  });

  it('constructs correct mailto link on submit', () => {
    render(
      <LanguageProvider>
        <Contact />
      </LanguageProvider>
    );
    
    // Fill out form
    fireEvent.change(screen.getByLabelText('Your Name'), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByLabelText('Your Email'), { target: { value: 'john@example.com' } });
    fireEvent.change(screen.getByLabelText('Subject'), { target: { value: 'Test Subject' } });
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello world' } });
    
    // Submit
    const submitButton = screen.getByRole('button', { name: /Send Message/i });
    
    // Wrap in form submission logic (simulated click inside form)
    fireEvent.click(submitButton);
    
    expect(window.location.href).toContain('mailto:maheshspt25@gmail.com');
    expect(window.location.href).toContain('Test%20Subject%20-%20from%20John%20Doe');
  });
});
