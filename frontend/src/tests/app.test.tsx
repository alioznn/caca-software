import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from '../App';

// Mock the API module
vi.mock('../lib/api', () => ({
  api: {
    get: vi.fn(),
    post: vi.fn(),
    interceptors: {
      request: { use: vi.fn() },
      response: { use: vi.fn() },
    },
  },
}));

// Mock the features store
vi.mock('../store/features', () => ({
  useFeaturesStore: () => ({
    features: [
      { id: 1, title: 'Test Feature', desc: 'Test Description', icon: 'Test' },
    ],
    loading: false,
    error: null,
    fetchFeatures: vi.fn(),
  }),
}));

// Mock react-router-dom
vi.mock('react-router-dom', () => ({
  BrowserRouter: ({ children }: { children: React.ReactNode }) => children,
  Routes: ({ children }: { children: React.ReactNode }) => children,
  Route: ({ element }: { element: React.ReactNode }) => element,
  Link: ({ children, to }: { children: React.ReactNode; to: string }) => (
    <a href={to}>{children}</a>
  ),
  useLocation: () => ({ pathname: '/' }),
}));

describe('App', () => {
  it('renders CACA Software title in navbar', () => {
    render(<App />);
    const navbar = screen.getByRole('navigation');
    expect(navbar).toBeInTheDocument();
    expect(navbar).toHaveTextContent('CACA');
  });

  it('renders navigation links', () => {
    render(<App />);
    expect(screen.getAllByText('Özellikler')).toHaveLength(2); // Navbar + Footer
    expect(screen.getAllByText('İletişim')).toHaveLength(3); // Navbar + Footer + Mobile menu
    expect(screen.getByText('Başla')).toBeInTheDocument();
  });

  it('renders hero section', () => {
    render(<App />);
    expect(screen.getByText('Modern Web')).toBeInTheDocument();
    expect(screen.getByText('Uygulamaları')).toBeInTheDocument();
  });

  it('renders features section', () => {
    render(<App />);
    expect(screen.getByText('Neden CACA Software?')).toBeInTheDocument();
  });
});
