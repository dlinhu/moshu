import { useState, useRef, useEffect } from 'react';
import type { ReactNode } from 'react';

interface MenuDropdownProps {
  label: string;
  children: ReactNode;
}

export function MenuDropdown({ label, children }: MenuDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsOpen(!isOpen);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div className="menu-dropdown" ref={ref}>
      <button
        className={`menu-trigger ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        type="button"
        aria-expanded={isOpen}
      >
        {label}
      </button>
      {isOpen && <div className="menu-content">{children}</div>}
    </div>
  );
}