
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-blue-600 text-white p-4 shadow-md sticky top-0 z-50 transition-all">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 sm:h-8 sm:w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
          <h1 className="text-lg sm:text-xl font-bold tracking-tight">Ek Boss Sido</h1>
        </div>
        <div className="text-xs sm:text-sm font-medium px-2 py-1 bg-white/10 rounded-lg">Lunda Norte, AO</div>
      </div>
    </header>
  );
};

export default Header;
