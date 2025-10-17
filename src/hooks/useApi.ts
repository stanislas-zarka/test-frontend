import { useState, useCallback } from 'react';

interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useApi<T>() {
  const [state, setState] = useState<ApiState<T>>({ data: null, loading: false, error: null });

  const request = useCallback(async (url: string) => {
    setState({ data: null, loading: true, error: null });
    try {
      const res = await fetch(url);
      const data = await res.json();
      if (data.Response === 'True') {
        setState({ data, loading: false, error: null });
      } else {
        setState({ data: null, loading: false, error: data.Error || 'No results found.' });
      }
    } catch (e) {
      setState({ data: null, loading: false, error: 'Failed to fetch data.' });
    }
  }, []);

  return { ...state, request };
}
