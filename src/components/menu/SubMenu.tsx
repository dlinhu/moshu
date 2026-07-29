import { useState, useRef, useEffect } from 'react';

interface SubMenuItem {
  label: string;
  onClick?: () => void;
}

interface SubMenuProps {
  label: string;
  items: SubMenuItem[];
}

export function SubMenu({ label, items }: SubMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [subMenuOpen, setSubMenuOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const subMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
        setSubMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div
      className="menu-item sub-menu-trigger"
      ref={ref}
      onMouseEnter={() => setSubMenuOpen(true)}
      onMouseLeave={() => setSubMenuOpen(false)}
      onClick={(e) => {
        e.stopPropagation();
        setIsOpen(!isOpen);
      }}
    >
      <span className="menu-item-label">{label}</span>
      <span className="sub-menu-arrow">▶</span>
      {(isOpen || subMenuOpen) && (
        <div className="sub-menu" ref={subMenuRef}>
          {items.map((item, index) => (
            <button
              key={index}
              className="menu-item"
              onClick={(e) => {
                e.stopPropagation();
                item.onClick?.();
                setIsOpen(false);
                setSubMenuOpen(false);
              }}
              type="button"
            >
              <span className="menu-item-label">{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}