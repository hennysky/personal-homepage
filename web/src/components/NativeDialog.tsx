import {useCallback, useEffect, useRef, type ReactNode} from 'react';

let supportsDisplayTransitionCache: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (supportsDisplayTransitionCache !== undefined) return supportsDisplayTransitionCache;
  if (typeof window === 'undefined' || !window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransitionCache = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransitionCache;
}

function supportsTopLayerExit(): boolean {
  return typeof window !== 'undefined' && Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay();
}

function isOutsideRect(e: PointerEvent, el: HTMLElement): boolean {
  const r = el.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
}

export interface NativeDialogProps {
  open: boolean;
  onClose: () => void;
  transition?: (dialog: HTMLDialogElement, closing: boolean) => Animation | undefined;
  labelledBy?: string;
  ariaLabel?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Accessible native <dialog> wrapper following Modern Web Guidance:
 * - showModal() top-layer rendering, inert background, focus return, Esc dismissal
 * - @starting-style + allow-discrete top-layer animations with Firefox/Safari exit fallback
 * - closedby="any" light dismiss with Safari outside-rect pointer fallback
 */
export function NativeDialog({
  open,
  onClose,
  transition,
  labelledBy,
  ariaLabel,
  className = '',
  children,
}: NativeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closingRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const animatedClose = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open || closingRef.current) return;

    if (transition) {
      closingRef.current = true;
      await transition(dialog, true)?.finished.catch(() => {});
      closingRef.current = false;
    } else if (!supportsTopLayerExit()) {
      closingRef.current = true;
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({subtree: true});
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => window.setTimeout(r, 320)),
        ]);
      }
      dialog.removeAttribute('data-closing');
      closingRef.current = false;
    }

    if (dialog.open) {
      dialog.close();
    }
  }, [transition]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      dialog.removeAttribute('data-closing');
      closingRef.current = false;
      if (!dialog.open) {
        dialog.showModal();
        transition?.(dialog, false);
      }
    } else if (dialog.open) {
      void animatedClose();
    }
  }, [open, animatedClose, transition]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (e: Event) => {
      if (transition || !supportsTopLayerExit()) {
        e.preventDefault();
        void animatedClose();
      }
    };

    const handleClose = () => {
      dialog.returnValue = '';
      onCloseRef.current();
    };

    // Light-dismiss fallback when closedby is unsupported (e.g., Safari)
    let pressedOutside = false;
    const needsFallbackLightDismiss = !('closedBy' in HTMLDialogElement.prototype);

    const handlePointerDown = (e: PointerEvent) => {
      if (!dialog.open) return;
      pressedOutside = isOutsideRect(e, dialog);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!dialog.open) return;
      if (pressedOutside && isOutsideRect(e, dialog)) {
        void animatedClose();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('close', handleClose);
    if (needsFallbackLightDismiss) {
      dialog.addEventListener('pointerdown', handlePointerDown);
      dialog.addEventListener('pointerup', handlePointerUp);
    }

    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('close', handleClose);
      if (needsFallbackLightDismiss) {
        dialog.removeEventListener('pointerdown', handlePointerDown);
        dialog.removeEventListener('pointerup', handlePointerUp);
      }
    };
  }, [animatedClose, transition]);

  const dialogExtraProps = {closedby: 'any'} as Record<string, string>;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : ariaLabel}
      className={`site-dialog ${className}`}
      {...dialogExtraProps}
    >
      {children}
    </dialog>
  );
}
