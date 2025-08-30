import React from 'react';

const Toggle = ({ options, activeOption, onToggle, className = '' }) => {
  return (
    <div className={`flex bg-blue-100/70 dark:bg-gray-700 rounded-xl p-1.5 ${className}`}>
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onToggle(option.value)}
          className={`flex-1 py-2.5 px-4 rounded-lg font-bold transition-all duration-300 ${
            activeOption === option.value
              ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
              : 'text-blue-700 dark:text-blue-300 hover:text-blue-900 dark:hover:text-white hover:bg-blue-200/50 dark:hover:bg-blue-900/20'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default Toggle;
