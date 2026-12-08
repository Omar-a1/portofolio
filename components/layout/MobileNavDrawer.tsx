"use client";

import type { NavItem } from "@/data/portfolio";

interface MobileNavDrawerProps {
  isOpen: boolean;
  items: NavItem[];
  activeTab: string;
  onSelect: (id: string) => void;
  onClose: () => void;
}

export default function MobileNavDrawer({
  isOpen,
  items,
  activeTab,
  onSelect,
  onClose,
}: MobileNavDrawerProps) {
  const email = "3ommar.mail@gmail.com";
  return (
    <>
      <div className={`mobile-nav-drawer ${isOpen ? "open" : ""}`}>
        <div className="mobile-nav-content">
          <ul className="mobile-nav-list">
            {items.map((item, index) => {
              const isActive = activeTab === item.id;
              return (
                <li key={item.id} className="mobile-nav-item">
                  <button
                    onClick={() => onSelect(item.id)}
                    className={`mobile-nav-link ${isActive ? "active" : ""}`}
                  >
                    <span className="mobile-link-num">0{index + 1}</span>
                    <span className="mobile-link-label">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mobile-nav-footer">
            <p className="mobile-nav-desc">
              مطور واجهات وتطبيقات متكاملة (Full Stack Developer)
            </p>
            <a
              href={`mailto:${email}`}
              className="mobile-nav-email"
              dir="ltr"
            >
              {email}
            </a>
          </div>
        </div>
      </div>

      {isOpen && <div className="mobile-backdrop" onClick={onClose} />}
    </>
  );
}
