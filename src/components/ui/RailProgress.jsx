import { useEffect, useRef, useState } from 'react';
import { ChevronsRight } from 'lucide-react';

/* Film-strip progress for a sideways scroll row. Place it directly after the row. Shown on phones only. */
export default function RailProgress({ dark = false }) {
  const me = useRef(null);
  const [p, setP] = useState(0);
  const [n, setN] = useState(0);
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    const rail = me.current && me.current.previousElementSibling;
    if (!rail) return undefined;
    const update = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      setN(rail.children.length);
      setP(max > 0 ? Math.min(1, Math.max(0, rail.scrollLeft / max)) : 0);
      if (rail.scrollLeft > 8) setMoved(true);
    };
    update();
    rail.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { rail.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  const count = Math.max(n, 1);
  const active = n > 1 ? Math.round(p * (n - 1)) : 0;
  const w = 100 / count;
  return (
    <div ref={me} className={`railprog ${dark ? 'railprog--dark' : ''}`} aria-hidden="true">
      <span className={`railprog__hint ${moved ? 'is-gone' : ''}`}>Swipe <ChevronsRight size={14} strokeWidth={2.4} /></span>
      <span className="railprog__track"><i className="railprog__thumb" style={{ width: `${w}%`, left: `${p * (100 - w)}%` }} /></span>
      <span className="railprog__count">{String(active + 1).padStart(2, '0')}/{String(count).padStart(2, '0')}</span>
    </div>
  );
}
