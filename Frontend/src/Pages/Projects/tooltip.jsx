import React from 'react';
import ReactDOM from 'react-dom';

const Tooltip = ({ children, position }) => {
  return ReactDOM.createPortal(
    <div
      className="fixed bg-[#282c33] text-white text-sm px-3 py-2 rounded z-50 transition-all duration-300 transform ease-in-out"
      style={{ left: position.left, top: position.top }}
    >
      {children}
    </div>,
    document.getElementById('tooltip-root')
  );
};

export default Tooltip;
