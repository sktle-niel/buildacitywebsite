import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">
            Build a City
          </h1>
          <div className="text-sm text-gray-500">
            Owned by <span className="font-medium">Two Wheels Zone</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;