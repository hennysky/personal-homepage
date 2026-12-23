import {useEffect, useLayoutEffect, useRef, useState} from 'react';

/**
 * From md up, sizes the one-line headline (inline-block, nowrap) to span its
 * parent's content box exactly. Below md it keeps its CSS size and wraps.
 * Either way the final size is published on the parent as --mega, which the
 * stage uses to tuck up under the type.
 */
export function useFitHeadline<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;
    const wide = window.matchMedia('(min-width: 768px)');

    const PROBE = 100;
    const fit = () => {
      if (wide.matches) {
        el.style.fontSize = `${PROBE}px`;
        const styles = getComputedStyle(parent);
        const available = parent.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight);
        const natural = el.offsetWidth;
        if (natural > 0) {
          const targetWidth = Math.min(available * 0.76, 1080);
          const fitted = Math.min(Math.max((PROBE * targetWidth) / natural, 64), 136);
          el.style.fontSize = `${fitted}px`;
        }
      } else {
        el.style.fontSize = '';
      }
      parent.style.setProperty('--mega', getComputedStyle(el).fontSize);
    };

    fit();
    // Re-fit once Satoshi swaps in; its advances differ from the fallback.
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(parent);
    return () => ro.disconnect();
  }, []);

  return ref;
}

const THEME_KEY = 'otis-theme';

export function useTheme() {
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved) return saved === 'dark';
    } catch {
      /* storage blocked — fall through to the system setting */
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0e1015' : '#e8ebf1');
    try {
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    } catch {
      /* not persisted; fine */
    }
  }, [dark]);

  return [dark, () => setDark((d) => !d)] as const;
}

/** Tracks whether a sentinel element has scrolled past the top of the viewport (zero scroll-listener reflow). */
export function useScrolledPast(thresholdPx: number) {
  const [past, setPast] = useState(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const next = window.scrollY > thresholdPx;
      setPast((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [thresholdPx]);

  return past;
}

/** One-shot IntersectionObserver hook (zero scroll listeners, zero synchronous layout reflows). */
export function useInViewOnce<T extends HTMLElement>(rootMargin = '120px 0px 120px 0px') {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting || e.boundingClientRect.top < window.innerHeight)) {
          setVisible(true);
          io.disconnect();
        }
      },
      {threshold: 0.01, rootMargin},
    );
    io.observe(el);

    return () => io.disconnect();
  }, [visible, rootMargin]);

  return [ref, visible] as const;
}

/** Detects prefers-reduced-motion reactively. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Smoothly counts from 0 to target when active becomes true.
 * Immediately returns target when prefers-reduced-motion is set.
 */
export function useCountUp(target: number, active: boolean, durationMs = 750) {
  const reduced = useReducedMotion();
  const [value, setValue] = useState(() => (reduced ? target : 0));

  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      // easeOutExpo
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setValue(target * eased);
      if (t < 1) {
        raf = window.requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [target, active, durationMs, reduced]);

  return value;
}

/**
 * Tracks active section ID for floating navigation highlight.
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * .35;
      const current = elements.find(el => {
        const rect = el.getBoundingClientRect();
        return rect.top <= line && rect.bottom > line;
      });
      const next = current?.id ?? '';
      setActive((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids]);

  return active;
}

/** Use the reading line for stacked cards. Side-by-side cards follow pointer or focus. */
export function useReadingLabel(section: string) {
  const [label, setLabel] = useState('');
  useEffect(() => {
    setLabel('');
    const root = document.getElementById(section);
    if (!root || !['track', 'projects'].includes(section)) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-caption]'));
    const visible = new Set<HTMLElement>();
    let pointed: HTMLElement | null = null;
    const update = () => {
      const item = pointed || (visible.size === 1 ? [...visible][0] : null);
      setLabel(item?.dataset.caption ?? '');
    };
    const createObserver = () => new IntersectionObserver(entries => {
      for (const entry of entries) {
        const item = entry.target as HTMLElement;
        if (entry.isIntersecting) visible.add(item);
        else {
          visible.delete(item);
          if (pointed === item) pointed = null;
        }
      }
      update();
    }, {rootMargin: `-${innerHeight * .35}px 0px -${innerHeight * .55}px 0px`});
    let observer = createObserver();
    const resize = () => {
      observer.disconnect();
      visible.clear();
      observer = createObserver();
      items.forEach(item => observer.observe(item));
    };
    window.addEventListener('resize', resize);
    const identify = (event: Event) => {
      pointed = event.target instanceof Element ? event.target.closest('[data-caption]') : null;
      update();
    };
    const clear = () => {pointed = null; update();};
    items.forEach(item => observer.observe(item));
    root.addEventListener('pointerover', identify);
    root.addEventListener('focusin', identify);
    root.addEventListener('pointerleave', clear);
    root.addEventListener('focusout', clear);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      root.removeEventListener('pointerover', identify);
      root.removeEventListener('focusin', identify);
      root.removeEventListener('pointerleave', clear);
      root.removeEventListener('focusout', clear);
    };
  }, [section]);
  return label;
}
