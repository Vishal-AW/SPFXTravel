//import React from 'react';
import * as React from "react";
interface HeaderProps {
  breadcrumb: string[];
}

const Header: React.FC<HeaderProps> = ({ breadcrumb }) => {
  return (
    <header className="header">
      <div className="breadcrumb">
        {breadcrumb.map((item, index) => (
          <span key={index}>
            <span className={index === breadcrumb.length - 1 ? 'active' : ''}>
              {item}
            </span>
            {index < breadcrumb.length - 1 && ' / '}
          </span>
        ))}
      </div>
    </header>
  );
};

export default Header;