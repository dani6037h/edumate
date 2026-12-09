import { NavLink, useLocation } from 'react-router-dom';
import { cn } from '../../utils/classNames';
import { NavGlyph, type NavGlyphName } from './NavGlyph';

interface MobileBottomNavProps {
  onMoreClick: () => void;
  isMoreOpen: boolean;
}

const items: Array<{ to: string; label: string; icon: NavGlyphName; end?: boolean }> = [
  { to: '/dashboard', label: 'خانه', icon: 'home', end: true },
  { to: '/tasks', label: 'تکالیف', icon: 'tasks' },
  { to: '/study-planner', label: 'برنامه', icon: 'planner' },
  { to: '/ai-assistant', label: 'دستیار', icon: 'assistant' },
];

const morePaths = new Set(['/subjects', '/notes', '/analytics', '/quizzes', '/settings']);

export function MobileBottomNav({ onMoreClick, isMoreOpen }: MobileBottomNavProps) {
  const location = useLocation();
  const isMoreActive = morePaths.has(location.pathname);

  return (
    <nav className="mobile-dock lg:hidden" aria-label="ناوبری اصلی موبایل">
      <div className="mobile-dock__surface">
        {items.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => cn('mobile-dock__item', isActive && 'is-active')}
          >
            <span className="mobile-dock__icon-wrap"><NavGlyph name={item.icon} size={24} strokeWidth={1.75} /></span>
            <span className="mobile-dock__label">{item.label}</span>
          </NavLink>
        ))}
        <button
          type="button"
          className={cn('mobile-dock__item', (isMoreActive || isMoreOpen) && 'is-active')}
          onClick={onMoreClick}
          aria-label="بخش‌های بیشتر"
          aria-haspopup="dialog"
          aria-expanded={isMoreOpen}
          aria-controls="app-sidebar"
        >
          <span className="mobile-dock__icon-wrap"><NavGlyph name="more" size={24} strokeWidth={1.8} /></span>
          <span className="mobile-dock__label">بیشتر</span>
        </button>
      </div>
    </nav>
  );
}
