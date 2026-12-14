import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function CustomCursor() {
  const reducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const isHoverable = Boolean(
        target?.closest('a, button, input, textarea, [role="button"], [data-cursor="pointer"]')
      );
      setInteractive(isHoverable);
    };

    const onLeave = () => setPos({ x: -100, y: -100 });

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion]);

  if (!enabled || reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        transition: 'transform 0.08s ease-out',
      }}
    >
      <div
        className="-translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-200"
        style={{
          width: interactive ? '38px' : '22px',
          height: interactive ? '38px' : '22px',
          borderColor: interactive ? 'var(--accent-deep)' : 'rgba(185, 133, 133, 0.55)',
          backgroundColor: interactive ? 'rgba(216, 167, 167, 0.16)' : 'transparent',
        }}
      />
    </div>
  );
}
