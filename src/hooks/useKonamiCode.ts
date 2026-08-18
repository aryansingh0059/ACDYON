import { useEffect, useRef } from 'react';

const KONAMI_SEQUENCE = [
  'arrowup',
  'arrowup',
  'arrowdown',
  'arrowdown',
  'arrowleft',
  'arrowright',
  'arrowleft',
  'arrowright',
  'b',
  'a',
];

/**
 * useKonamiCode — Robust hook tracking the Konami sequence: ↑ ↑ ↓ ↓ ← → ← → B A
 *
 * Rules:
 * - Listens globally without interfering with normal user activity.
 * - Safely ignores keyboard input when typing inside input, textarea, select, or contenteditable.
 * - Resets on mismatch.
 * - Calls onSuccess callback upon exact sequence completion.
 */
export function useKonamiCode(onSuccess: () => void, enabled: boolean = true) {
  const bufferRef = useRef<string[]>([]);
  const callbackRef = useRef(onSuccess);

  useEffect(() => {
    callbackRef.current = onSuccess;
  }, [onSuccess]);

  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      // 1. Ignore if typing in form controls or editable areas
      const target = event.target as HTMLElement | null;
      if (target) {
        const tagName = target.tagName.toLowerCase();
        if (
          tagName === 'input' ||
          tagName === 'textarea' ||
          tagName === 'select' ||
          target.isContentEditable
        ) {
          return;
        }
      }

      const key = event.key.toLowerCase();
      const currentSequence = bufferRef.current;
      const nextExpectedKey = KONAMI_SEQUENCE[currentSequence.length];

      if (key === nextExpectedKey) {
        currentSequence.push(key);
        if (currentSequence.length === KONAMI_SEQUENCE.length) {
          bufferRef.current = [];
          callbackRef.current();
        }
      } else {
        // If the key happens to match the first key ('arrowup'), start a fresh sequence
        if (key === KONAMI_SEQUENCE[0]) {
          bufferRef.current = [key];
        } else {
          bufferRef.current = [];
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled]);
}
