
import React from 'react';
import { BoxIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-3">
        <BoxIcon className="w-8 h-8 text-blue-600" />
        <h1 className="text-2xl font-bold text-gray-800">
          Gestor de Inventario de Materiales
        </h1>
      </div>
    </header>
  );
};

export default Header;
