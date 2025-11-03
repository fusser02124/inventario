
import React, { useState } from 'react';
import { Material, TransactionType } from '../types';
import Card from './common/Card';
import { ArrowDownIcon, ArrowUpIcon } from './icons';

interface LogTransactionFormProps {
  materials: Material[];
  onLogTransaction: (data: {
    materialId: string;
    type: TransactionType;
    quantity: number;
    deliveredBy: string;
    receivedBy: string;
  }) => void;
}

const LogTransactionForm: React.FC<LogTransactionFormProps> = ({ materials, onLogTransaction }) => {
  const [type, setType] = useState<TransactionType>(TransactionType.INGRESS);
  const [materialId, setMaterialId] = useState<string>(materials[0]?.id || '');
  const [quantity, setQuantity] = useState<number | ''>('');
  const [deliveredBy, setDeliveredBy] = useState('');
  const [receivedBy, setReceivedBy] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!materialId || quantity === '' || quantity <= 0 || !deliveredBy.trim() || !receivedBy.trim()) {
      alert('Por favor, complete todos los campos correctamente.');
      return;
    }
    onLogTransaction({ materialId, type, quantity, deliveredBy, receivedBy });
    // Reset form
    setQuantity('');
    setDeliveredBy('');
    setReceivedBy('');
  };

  return (
    <Card title="Registrar Movimiento">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Transaction Type Toggle */}
        <div className="grid grid-cols-2 gap-2 rounded-md bg-gray-200 p-1">
          <button
            type="button"
            onClick={() => setType(TransactionType.INGRESS)}
            className={`flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors ${type === TransactionType.INGRESS ? 'bg-green-500 text-white shadow' : 'text-gray-600 hover:bg-gray-300'}`}
          >
            <ArrowDownIcon className="w-5 h-5" /> Ingreso
          </button>
          <button
            type="button"
            onClick={() => setType(TransactionType.EGRESS)}
            className={`flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors ${type === TransactionType.EGRESS ? 'bg-red-500 text-white shadow' : 'text-gray-600 hover:bg-gray-300'}`}
          >
            <ArrowUpIcon className="w-5 h-5" /> Egreso
          </button>
        </div>

        <div>
          <label htmlFor="materialId" className="block text-sm font-medium text-gray-700">Material</label>
          <select
            id="materialId"
            value={materialId}
            onChange={(e) => setMaterialId(e.target.value)}
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            required
          >
            <option value="" disabled>Seleccione un material</option>
            {materials.map(m => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">Cantidad</label>
          <input
            type="number"
            id="quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.valueAsNumber || '')}
            min="1"
            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="0"
            required
          />
        </div>

        <div>
          <label htmlFor="deliveredBy" className="block text-sm font-medium text-gray-700">Entregado por</label>
          <input
            type="text"
            id="deliveredBy"
            value={deliveredBy}
            onChange={(e) => setDeliveredBy(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Nombre de quien entrega"
            required
          />
        </div>

        <div>
          <label htmlFor="receivedBy" className="block text-sm font-medium text-gray-700">Recibido por</label>
          <input
            type="text"
            id="receivedBy"
            value={receivedBy}
            onChange={(e) => setReceivedBy(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Nombre de quien recibe"
            required
          />
        </div>

        <button
          type="submit"
          className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 ${type === TransactionType.INGRESS ? 'bg-green-600 hover:bg-green-700 focus:ring-green-500' : 'bg-red-600 hover:bg-red-700 focus:ring-red-500'}`}
        >
          Registrar {type}
        </button>
      </form>
    </Card>
  );
};

export default LogTransactionForm;
