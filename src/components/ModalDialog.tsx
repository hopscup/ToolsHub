import {useLayoutEffect, useRef, type ReactNode} from 'react';
import {useIsPresent} from './CssTransitions';

const controls = 'a[href],button,input,textarea,select,[tabindex]';
const visible = (el: HTMLElement) => el.getClientRects().length && !el.matches(':disabled,[inert] *');

export function ModalDialog({children, titleId, onDismiss, serviceId}: {
  children: ReactNode;
  titleId: string;
  onDismiss: () => void;
  serviceId?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const present = useIsPresent();
  const originalService = useRef(serviceId);

  useLayoutEffect(() => {
    const dialog = ref.current!;
    const opener = document.activeElement;
    dialog.showModal();
    dialog.querySelector('button')?.focus({preventScroll: true});
    return () => {
      dialog.close();
      if (opener instanceof HTMLElement && opener !== document.body && visible(opener)) {
        opener.focus({preventScroll: true});
        return;
      }
      // A direct service URL has no opener. Wait for the catalogue to be restored.
      const id = originalService.current;
      if (!id) return;
      requestAnimationFrame(() => {
        if (document.querySelector('dialog:modal')) return;
        const card = document.querySelector(`[data-catalog-card="${CSS.escape(id)}"]`);
        const target = Array.from(card?.querySelectorAll<HTMLElement>('a[href^="/"]') ?? []).find(visible)
          ?? Array.from(document.querySelectorAll<HTMLElement>('main a[href], main button, .site-search-field input')).find(visible);
        target?.focus({preventScroll: true});
        target?.scrollIntoView({block: 'center', behavior: 'instant'});
      });
    };
  }, []);

  return (
    <dialog ref={ref} role="dialog" aria-modal="true" aria-labelledby={titleId}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none border-0 bg-transparent p-4 text-inherit open:flex items-center justify-center backdrop:bg-transparent"
      onCancel={event => {
        event.preventDefault();
        if (present) onDismiss();
      }}
      onKeyDown={event => {
        if (event.key !== 'Tab') return;
        const dialog: HTMLDialogElement = ref.current!;
        const items = Array.from(dialog.querySelectorAll<HTMLElement>(controls))
          .filter(el => el.tabIndex >= 0 && visible(el));
        const first = items[0], last = items[items.length - 1];
        if (document.activeElement === (event.shiftKey ? first : last) || !items.includes(document.activeElement as HTMLElement)) {
          event.preventDefault();
          (event.shiftKey ? last : first)?.focus();
        }
      }}>
      {children}
    </dialog>
  );
}

export function useConsentClearance(open: boolean) {
  useLayoutEffect(() => {
    if (!open) return;
    const panel = document.getElementById('analytics-consent-title')?.closest('aside');
    if (!panel) return;
    const root = document.documentElement;
    const previous = root.style.scrollPaddingBlockEnd;
    const reveal = () => {
      const target = document.activeElement;
      if (!(target instanceof HTMLElement) || target === document.body || panel.contains(target) || document.querySelector('dialog:modal')) return;
      const rect = target.getBoundingClientRect();
      const bounds = panel.getBoundingClientRect();
      const bottom = panel.offsetTop - 12;
      if (rect.left < bounds.right && rect.right > bounds.left && rect.bottom > bottom) {
        window.scrollBy({top: rect.bottom - bottom, behavior: 'instant'});
      }
    };
    const resize = () => {
      root.style.scrollPaddingBlockEnd = `${innerHeight - panel.offsetTop + 12}px`;
      reveal();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(panel);
    document.addEventListener('focusin', reveal);
    window.addEventListener('resize', resize);
    resize();
    return () => {
      observer.disconnect();
      document.removeEventListener('focusin', reveal);
      window.removeEventListener('resize', resize);
      root.style.scrollPaddingBlockEnd = previous;
    };
  }, [open]);
}
