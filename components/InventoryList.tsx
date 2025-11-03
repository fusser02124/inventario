import React from 'react';
import { Material } from '../types';
import Card from './common/Card';
import { BoxIcon } from './icons';

interface InventoryListProps {
  materials: Material[];
}

const InventoryList: React.FC<InventoryListProps> = ({ materials }) => {
  return (
    <Card title="Inventario Actual">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Foto
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Material
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Stock
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {materials.length > 0 ? (
              materials.sort((a,b) => a.name.localeCompare(b.name)).map(material => (
                <tr key={material.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {material.imageUrl ? (
                      <img src={material.imageUrl} alt={material.name} className="h-10 w-10 rounded-md object-cover" />
                    ) : (
                      <div className="h-10 w-10 rounded-md bg-gray-200 flex items-center justify-center text-gray-400">
                        <BoxIcon className="w-5 h-5" />
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{material.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-right font-mono">{material.stock}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="px-6 py-4 text-center text-sm text-gray-500">No hay materiales registrados.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default InventoryList;
