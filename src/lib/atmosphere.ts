/**
 * Lightweight pointer spotlight tracker for `.card` elements.
 * Updates CSS custom properties (--mx, --my) without triggering React re-renders.
 */
export function initCardSpotlight(): () => void {
  if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) {
    return () => {};
  }

  let rafId = 0;
  let lastCard: HTMLElement | null = null;
  let clientX = 0;
  let clientY = 0;

  const update = () => {
    rafId = 0;
    if (!lastCard) return;
    const rect = lastCard.getBoundingClientRect();
    lastCard.style.setProperty("--mx", `${clientX - rect.left}px`);
    lastCard.style.setProperty("--my", `${clientY - rect.top}px`);
  };

  const onPointerMove = (e: PointerEvent) => {
    const target = e.target as HTMLElement | null;
    const card = target?.closest<HTMLElement>(".card") ?? null;
    if (!card) {
      lastCard = null;
      return;
    }
    lastCard = card;
    clientX = e.clientX;
    clientY = e.clientY;
    if (!rafId) {
      rafId = requestAnimationFrame(update);
    }
  };

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  return () => {
    window.removeEventListener("pointermove", onPointerMove);
    if (rafId) cancelAnimationFrame(rafId);
  };
}
