import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-springfield-yellow p-4 shadow-md text-center border-b-4 border-black">
      <h1 className="text-3xl md:text-4xl font-extrabold text-springfield-text drop-shadow-md tracking-wider">
        Springfield<span className="text-springfield-blue">ify</span>
      </h1>
      <p className="text-sm font-semibold mt-1 text-gray-800">Turn yourself into a toon!</p>
    </header>
  );
};
