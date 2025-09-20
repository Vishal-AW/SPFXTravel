//import React, { useState } from 'react';
import * as React from "react";
import { useState } from "react";
interface NavigationItem {
  id: string;
  label: string;
  icon: string;
  active?: boolean;
  hasSubmenu?: boolean;
  submenuItems?: { id: string; label: string }[];
}

interface SidebarProps {
  navigationItems: NavigationItem[];
  onNavigationClick: (itemId: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ navigationItems, onNavigationClick }) => {
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSubmenu = (itemId: string) => {
    setExpandedMenus(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleNavigationClick = (item: NavigationItem) => {
    if (item.hasSubmenu) {
      toggleSubmenu(item.id);
    } else {
      onNavigationClick(item.id);
      // Close mobile menu on item click
      setIsMobileOpen(false);
    }
  };

  const handleSubmenuClick = (itemId: string) => {
    onNavigationClick(itemId);
    setIsMobileOpen(false);
  };

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
    // Close all expanded menus when collapsing
    if (!isCollapsed) {
      setExpandedMenus([]);
    }
  };
  const renderIcon = (iconName: string) => {
    const iconPaths = {
      home: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",
      users: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
      document: "M9 2a1 1 0 000 2h6a1 1 0 100-2H9zM4 5a2 2 0 012-2v1a1 1 0 001 1h6a1 1 0 001-1V3a2 2 0 012 2v6.586l-1.293-1.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L16 11.586V5a4 4 0 00-4-4H8a4 4 0 00-4 4v10a4 4 0 004 4h8a4 4 0 004-4v-3a1 1 0 10-2 0v3a2 2 0 01-2 2H8a2 2 0 01-2-2V5z",
      building: "M4 21V9l8-4 8 4v12a1 1 0 01-1 1H5a1 1 0 01-1-1zM9 13h6v2H9v-2zm0 4h6v2H9v-2z",
      folder: "M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z",
      grid: "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z",
      star: "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z",
      settings: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    };

    return (
      <svg className="nav-icon" viewBox="0 0 24 24" fill="currentColor">
        <path d={iconPaths[iconName as keyof typeof iconPaths] || iconPaths.home} />
      </svg>
    );
  };

  const renderSubmenu = (item: NavigationItem) => {
    if (!item.hasSubmenu || !item.submenuItems || !expandedMenus.includes(item.id)) {
      return null;
    }

    return (
      <ul className="submenu">
        {item.submenuItems.map((subItem) => (
          <li key={subItem.id} className="submenu-item">
            <a
              href="#"
              className="submenu-link"
              onClick={(e) => {
                e.preventDefault();
                handleSubmenuClick(subItem.id);
              }}
            >
              {subItem.label}
            </a>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button 
        className="mobile-menu-btn"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        <svg className="menu-icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="mobile-overlay"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <div className={`sidebar ${isMobileOpen ? 'open' : ''} ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="logo">
        <span className={`logo-text ${isCollapsed ? 'hidden' : ''}`}>
          TRAVE<span className="highlight">X</span>IO
        </span>
        <button className="sidebar-toggle" onClick={toggleSidebar}>
          <svg className="toggle-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d={isCollapsed ? "M9 18l6-6-6-6" : "M15 18l-6-6 6-6"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
      <nav>
        <ul className="nav-menu">
          {navigationItems.map((item) => (
            <li key={item.id} className="nav-item">
              <a
                href="#"
                className={`nav-link ${item.active ? 'active' : ''} ${expandedMenus.includes(item.id) ? 'expanded' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigationClick(item);
                }}
              >
                {renderIcon(item.icon)}
                <span className={isCollapsed ? 'nav-text hidden' : 'nav-text'}>{item.label}</span>
                {item.hasSubmenu && (
                  <svg className={`chevron-icon ${isCollapsed ? 'hidden' : ''}`} viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12l-4.58 4.59z" />
                  </svg>
                )}
              </a>
              {!isCollapsed && renderSubmenu(item)}
            </li>
          ))}
        </ul>
      </nav>
    </div>
    </>
  );
};

export default Sidebar;