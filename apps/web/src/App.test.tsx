import type { SystemStatus } from '@expenses/shared';
import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { renderWithProviders } from './test/render';
import { server } from './test/server';

// These tests look for what a user would see, not for component internals.
describe('App', () => {
  it('shows a loading message, then the database status', async () => {
    server.use(http.get('/api/status', () => HttpResponse.json<SystemStatus>({ database: 'up' })));

    renderWithProviders(<App />);

    expect(screen.getByText('Checking…')).toBeInTheDocument();
    expect(await screen.findByText('Database: up')).toBeInTheDocument();
  });

  it('shows an error when the API fails', async () => {
    server.use(http.get('/api/status', () => new HttpResponse(null, { status: 500 })));

    renderWithProviders(<App />);

    expect(await screen.findByRole('alert')).toHaveTextContent('Could not reach the API.');
  });

  it('shows an error when the API sends an unexpected shape', async () => {
    server.use(http.get('/api/status', () => HttpResponse.json({ database: 'maybe' })));

    renderWithProviders(<App />);

    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });
});
