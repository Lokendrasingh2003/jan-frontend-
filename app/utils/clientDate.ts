"use client";

import { useSyncExternalStore } from 'react';

const LOCALE = 'en-IN';

export type ClientDateInput = Date | string | number;

export const useIsClient = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

const toDate = (input: ClientDateInput): Date => {
  if (input instanceof Date) return input;
  return new Date(input);
};

export const formatDateClient = (input: ClientDateInput): string => {
  const formatter = new Intl.DateTimeFormat(LOCALE, {
    timeZone: 'UTC',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  return formatter.format(toDate(input));
};

export const formatDateTimeClient = (input: ClientDateInput): string => {
  const formatter = new Intl.DateTimeFormat(LOCALE, {
    timeZone: 'UTC',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  return formatter.format(toDate(input));
};
