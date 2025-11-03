
import React from 'react';
import { Transaction, TransactionType } from '../types';
import Card from './common/Card';
import { ArrowDownIcon, ArrowUpIcon } from './icons';

interface TransactionHistoryProps {
  transactions: Transaction[];
}

const TransactionItem: React.FC<{ transaction: Transaction }> = ({ transaction }) => {
  const isIngress = transaction.type === TransactionType.INGRESS;
  const bgColor = isIngress ? 'bg-green-100' : 'bg-red-100';
  const iconColor = isIngress ? 'text-green-600' : 'text-red-600';
  const textColor = isIngress ? 'text-green-800' : 'text-red-800';
  const sign = isIngress ? '+' : '-';

  return (
    <li className={`p-4 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between ${bgColor}`}>
      <div className="flex items-center gap-4 mb-2 sm:mb-0">
        <div className={`p-2 rounded-full ${iconColor} bg-white`}>
          {isIngress ? <ArrowDownIcon className="w-5 h-5" /> : <ArrowUpIcon className="w-5 h-5" />}
        </div>
        <div>
          <p className="font-bold text-gray-900">{transaction.materialName}</p>
          <p className="text-sm text-gray-600">
            <span className="font-semibold">{isIngress ? 'Recibe:' : 'Entrega:'}</span> {transaction.receivedBy} &larr; <span className="font-semibold">{isIngress ? 'Entrega:' : 'Recibe:'}</span> {transaction.deliveredBy}
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className={`font-bold text-lg ${textColor}`}>{sign}{transaction.quantity}</p>
        <p className="text-xs text-gray-500">{transaction.timestamp.toLocaleString()}</p>
      </div>
    </li>
  );
};

const TransactionHistory: React.FC<TransactionHistoryProps> = ({ transactions }) => {
  return (
    <Card title="Historial de Movimientos">
      <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
        {transactions.length > 0 ? (
          transactions.map(tx => <TransactionItem key={tx.id} transaction={tx} />)
        ) : (
          <p className="text-center text-sm text-gray-500 py-4">No hay transacciones registradas.</p>
        )}
      </div>
    </Card>
  );
};

export default TransactionHistory;
