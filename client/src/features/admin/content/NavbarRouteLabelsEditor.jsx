/**
 * Inline editor for fixed Navbar menu route labels reused dynamically by Footer Quick Links.
 */
export default function NavbarRouteLabelsEditor({ content, setContent }) {
  const navItems = Array.isArray(content.navigationItems) ? content.navigationItems : [];

  const updateLabel = (index, value) => {
    const next = navItems.map((item, idx) => (idx === index ? { ...item, label: value } : item));
    setContent((prev) => ({ ...prev, navigationItems: next }));
  };

  return (
    <div className="space-y-3 pt-4 border-t border-outline dark:border-outline-dark">
      <p className="font-label text-sm font-medium">
        Fixed Page Menu Labels (Reused Automatically by Footer Quick Links)
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {navItems.map((item, idx) => (
          <label key={item.to || idx} className="flex flex-col gap-1 text-xs">
            <span className="font-mono text-on-surface-variant dark:text-on-dark-muted">
              Route: {item.to}
            </span>
            <input
              type="text"
              value={item.label || ''}
              onChange={(e) => updateLabel(idx, e.target.value)}
              maxLength={40}
              className="rounded-lg border border-outline dark:border-outline-dark bg-sand-ivory/40 dark:bg-surface-dark px-3 py-1.5 text-sm"
            />
          </label>
        ))}
      </div>
    </div>
  );
}
