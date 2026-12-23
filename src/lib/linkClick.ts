import type {MouseEvent} from 'react';

// Let the browser handle new tabs, new windows and downloads.
export const isPlainClick = (event: MouseEvent) =>
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
