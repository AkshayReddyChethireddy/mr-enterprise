import { render, screen, fireEvent } from '@testing-library/react';
import { Navbar } from '../components/Navbar';
import { describe, it, expect } from 'vitest';

describe('Navbar Component', () => {
  it('renders the brand name', () => {
    render(<Navbar />);
    expect(screen.getByText('RJ-Enterprise')).toBeInTheDocument();
  });

  it('contains navigation links', () => {
    render(<Navbar />);
    const desktopNav = screen.getAllByText('Dashboard');
    expect(desktopNav.length).toBeGreaterThan(0);
  });

  it('toggles mobile menu on button click', () => {
    render(<Navbar />);
    const button = screen.getByRole('button', { name: /toggle navigation menu/i });
    
    // Initially aria-expanded is false
    expect(button).toHaveAttribute('aria-expanded', 'false');

    // Click to open
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    
    // Click again to close
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });
});
