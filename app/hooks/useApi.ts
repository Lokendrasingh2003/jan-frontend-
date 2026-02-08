'use client';

import { useState, useCallback } from 'react';
import { ERROR_MESSAGES } from '../lib/constants';

interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface UseApiReturn<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  execute: (...args: unknown[]) => Promise<T | null>;
  reset: () => void;
}

interface ApiOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: HeadersInit;
  body?: unknown;
  params?: Record<string, string>;
}

/**
 * Custom hook for API calls with loading, error, and data states
 * Currently uses mock data, will be connected to real API later
 */
export function useApi<T = unknown>(
  endpoint: string,
  options: ApiOptions = {}
): UseApiReturn<T> {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (...args: unknown[]): Promise<T | null> => {
      setState({ data: null, loading: true, error: null });

      try {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        // TODO: Replace with actual API call
        // const url = new URL(`${API_CONFIG.baseUrl}${endpoint}`);
        // if (options.params) {
        //   Object.entries(options.params).forEach(([key, value]) => {
        //     url.searchParams.append(key, value);
        //   });
        // }

        // const response = await fetch(url.toString(), {
        //   method: options.method || 'GET',
        //   headers: {
        //     'Content-Type': 'application/json',
        //     ...options.headers,
        //   },
        //   body: options.body ? JSON.stringify(options.body) : undefined,
        // });

        // if (!response.ok) {
        //   throw new Error(`API Error: ${response.statusText}`);
        // }

        // const data = await response.json();

        // Mock response for now
        const { getMockData } = await import('../utils/mockData');
        const data = getMockData(endpoint) as T;

        setState({ data, loading: false, error: null });
        return data;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : ERROR_MESSAGES.networkError;
        setState({ data: null, loading: false, error: errorMessage });
        console.error('API Error:', err);
        return null;
      }
    },
    [endpoint]
  );

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);

  return {
    data: state.data,
    loading: state.loading,
    error: state.error,
    execute,
    reset,
  };
}

/**
 * Hook for GET requests
 */
export function useGet<T = unknown>(endpoint: string, params?: Record<string, string>): UseApiReturn<T> {
  return useApi<T>(endpoint, { method: 'GET', params });
}

/**
 * Hook for POST requests
 */
export function usePost<T = unknown>(endpoint: string): UseApiReturn<T> {
  return useApi<T>(endpoint, { method: 'POST' });
}

/**
 * Hook for PUT requests
 */
export function usePut<T = unknown>(endpoint: string): UseApiReturn<T> {
  return useApi<T>(endpoint, { method: 'PUT' });
}

/**
 * Hook for DELETE requests
 */
export function useDelete<T = unknown>(endpoint: string): UseApiReturn<T> {
  return useApi<T>(endpoint, { method: 'DELETE' });
}

/**
 * Hook for PATCH requests
 */
export function usePatch<T = unknown>(endpoint: string): UseApiReturn<T> {
  return useApi<T>(endpoint, { method: 'PATCH' });
}
