import React from 'react';

const ToggleActiveButton = ({ isActive, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
        isActive 
          ? 'bg-green-100 text-green-800' 
          : 'bg-gray-100 text-gray-800'
      }`}
    >
      {isActive ? 'Active' : 'Inactive'}
    </button>
  );
};

export default ToggleActiveButton;