import { useState, useEffect } from 'react';
import type { GitHubUser, GitHubSearchResponse } from '../types/github';

interface SearchState {
  users: GitHubUser[];
  loading: boolean;
  error: string | null;
}

const INITIAL_STATE: SearchState = { users: [], loading: false, error: null };

export function useGithubSearch(query: string): SearchState {
  const [state, setState] = useState<SearchState>(INITIAL_STATE);

  useEffect(() => {
    if (!query.trim()) {
      setState(INITIAL_STATE);
      return;
    }

    const controller = new AbortController();
    setState(prev => ({ ...prev, loading: true, error: null }));

    fetch(
      `https://api.github.com/search/users?q=${encodeURIComponent(query)}&per_page=12`,
      { signal: controller.signal },
    )
      .then(async res => {
        if (res.status === 403) {
          throw new Error('GitHub API rate limit exceeded. Please wait a moment.');
        }
        if (!res.ok) throw new Error(`Request failed with status ${res.status}.`);
        const data: GitHubSearchResponse = await res.json();
        return data;
      })
      .then(data => {
        setState({ users: data.items ?? [], loading: false, error: null });
      })
      .catch(err => {
        if (err.name === 'AbortError') return;
        setState({ users: [], loading: false, error: err.message });
      });

    return () => controller.abort();
  }, [query]);

  return state;
}
