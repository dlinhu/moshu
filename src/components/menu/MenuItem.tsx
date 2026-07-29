interface MenuItemProps {
  label: string;
  shortcut?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export function MenuItem({ label, shortcut, onClick, disabled }: MenuItemProps) {
  return (
    <button
      className="menu-item"
      onClick={onClick}
      disabled={disabled}
      type="button"
    >
      <span className="menu-item-label">{label}</span>
      {shortcut && <span className="menu-item-shortcut">{shortcut}</span>}
    </button>
  );
}