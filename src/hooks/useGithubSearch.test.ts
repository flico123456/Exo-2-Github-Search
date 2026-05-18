import { renderHook, waitFor } from '@testing-library/react';
import { vi, describe, it, expect, afterEach } from 'vitest';
import { useGithubSearch } from './useGithubSearch';

const mockUsers = [
  { id: 1, login: 'torvalds', avatar_url: 'https://example.com/1.png', html_url: 'https://github.com/torvalds', type: 'User' },
];

afterEach(() => vi.restoreAllMocks());

describe('useGithubSearch', () => {
  it('returns empty state when query is blank', () => {
    const { result } = renderHook(() => useGithubSearch(''));
    expect(result.current).toEqual({ users: [], loading: false, error: null });
  });

  it('returns users on successful fetch', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ items: mockUsers, total_count: 1 }), { status: 200 }),
    );

    const { result } = renderHook(() => useGithubSearch('torvalds'));

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.users).toEqual(mockUsers);
    expect(result.current.error).toBeNull();
  });

  it('sets error message on rate limit (403)', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('', { status: 403 }),
    );

    const { result } = renderHook(() => useGithubSearch('test'));

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toMatch(/rate limit/i);
    expect(result.current.users).toHaveLength(0);
  });

  it('returns empty list when API returns no items', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ items: [], total_count: 0 }), { status: 200 }),
    );

    const { result } = renderHook(() => useGithubSearch('xyzzy-no-match'));

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.users).toHaveLength(0);
    expect(result.current.error).toBeNull();
  });
});
