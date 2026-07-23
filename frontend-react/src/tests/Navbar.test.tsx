import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { describe, it, expect } from 'vitest';

describe('Navbar Component', () => {
  const renderWithRouter = (component: React.ReactNode) => {
    return render(<BrowserRouter>{component}</BrowserRouter>);
  };

  it('renders the brand name', () => {
    renderWithRouter(<Navbar />);
    expect(screen.getByText('MR')).toBeInTheDocument();
    expect(screen.getByText('Enterprise')).toBeInTheDocument();
  });

  it('contains navigation links', () => {
    renderWithRouter(<Navbar />);
    const desktopNav = screen.getAllByText('Dashboard');
    expect(desktopNav.length).toBeGreaterThan(0);
  });

  it('toggles mobile menu on button click', () => {
    renderWithRouter(<Navbar />);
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

