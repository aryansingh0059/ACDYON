import { type ClassValue, clsx } from 'clsx';

/** Merge class names. Thin wrapper around clsx. */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}
