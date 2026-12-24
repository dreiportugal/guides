import {useEffect, useState} from 'react';
import {flushSync} from 'react-dom';

/** Reads "#/shelf/entry" as ['shelf', 'entry']. */
function readHash(): string[] {
  return location.hash
    .replace(/^#\/?/, '')
    .split('/')
    .filter(Boolean)
    .map(part => {
      try {
        return decodeURIComponent(part);
      } catch {
        return part;
      }
    });
}

export function useRoute(onChange: () => void): string[] {
  const [route, setRoute] = useState(readHash);
  useEffect(() => {
    const update = () => {
      const apply = () =>
        flushSync(() => {
          setRoute(readHash());
          onChange();
        });
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || document.hidden || !document.startViewTransition) apply();
      else {
        // A quick second click skips the first fade. That is expected, not an error.
        document.startViewTransition(apply).ready.catch(() => {});
      }
    };
    addEventListener('hashchange', update);
    return () => removeEventListener('hashchange', update);
  }, [onChange]);
  return route;
}

/** Text that is still there after closing the page. */
export function useSavedText(key: string) {
  const [text, setText] = useState(() => {
    try {
      return localStorage.getItem(key) ?? '';
    } catch {
      return '';
    }
  });
  const save = (next: string) => {
    setText(next);
    try {
      localStorage.setItem(key, next);
    } catch {
      // Storage is blocked: the text still works until the page closes.
    }
  };
  return [text, save] as const;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Some browsers block the clipboard API on files opened from disk.
    const focused = document.activeElement as HTMLElement | null;
    const box = document.createElement('textarea');
    box.value = text;
    box.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.append(box);
    box.select();
    const ok = document.execCommand('copy');
    box.remove();
    focused?.focus();
    return ok;
  }
}

export function saveFile(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], {type: 'text/markdown'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
