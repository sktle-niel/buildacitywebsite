import React from 'react';

const Header: React.FC = () => {
  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark');
  };

  return (
    <header className="bg-white shadow-sm dark:bg-[#16171d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            Build a City
          </h1>

          <div className="flex items-center gap-3">
            <div className="text-sm text-gray-500 dark:text-gray-300">
              Owned by <span className="font-medium">Two Wheels Zone</span>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-gray-100 dark:hover:bg-white/10"
              aria-label="Toggle dark mode"
            >
              Theme
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

