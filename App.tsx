import React, { useState, useCallback } from 'react';
import { Material, Transaction, TransactionType } from './types';
import Header from './components/Header';
import AddMaterialForm from './components/AddMaterialForm';
import LogTransactionForm from './components/LogTransactionForm';
import InventoryList from './components/InventoryList';
import TransactionHistory from './components/TransactionHistory';
import { DownloadIcon } from './components/icons';

// Declara XLSX para satisfacer a TypeScript, ya que se carga desde una etiqueta de script.
declare var XLSX: any;

const App: React.FC = () => {
  const [materials, setMaterials] = useState<Material[]>([
    { id: 'mat-1', name: 'Tornillos 1/4"', stock: 500 },
    { id: 'mat-2', name: 'Tuercas 1/4"', stock: 500 },
    { id: 'mat-3', name: 'Martillos de Goma', stock: 25 },
    { id: 'mat-4', name: 'Cinta Aislante', stock: 100 },
  ]);
  
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const handleAddMaterial = useCallback((materialData: { name: string; imageUrl?: string }) => {
    if (materialData.name.trim() === '') {
      alert('El nombre del material no puede estar vacío.');
      return;
    }
    if (materials.some(m => m.name.toLowerCase() === materialData.name.toLowerCase().trim())) {
        alert('Este material ya existe.');
        return;
    }

    const newMaterial: Material = {
      id: `mat-${crypto.randomUUID()}`,
      name: materialData.name.trim(),
      stock: 0,
      imageUrl: materialData.imageUrl,
    };
    setMaterials(prev => [newMaterial, ...prev]);
  }, [materials]);

  const handleLogTransaction = useCallback((transactionData: Omit<Transaction, 'id' | 'timestamp' | 'materialName'>) => {
    const material = materials.find(m => m.id === transactionData.materialId);
    if (!material) {
      alert('Material no encontrado.');
      return;
    }

    if (transactionData.type === TransactionType.EGRESS && material.stock < transactionData.quantity) {
      alert(`No hay suficiente stock. Stock actual: ${material.stock}`);
      return;
    }

    const newTransaction: Transaction = {
      ...transactionData,
      id: `txn-${crypto.randomUUID()}`,
      timestamp: new Date(),
      materialName: material.name,
    };
    
    setTransactions(prev => [newTransaction, ...prev]);

    setMaterials(prevMaterials =>
      prevMaterials.map(m => {
        if (m.id === transactionData.materialId) {
          const newStock = transactionData.type === TransactionType.INGRESS
            ? m.stock + transactionData.quantity
            : m.stock - transactionData.quantity;
          return { ...m, stock: newStock };
        }
        return m;
      })
    );
  }, [materials]);

  const handleExportData = useCallback(() => {
    // Hoja de Inventario
    const inventoryData = materials.map(m => ({
        'ID Material': m.id,
        'Nombre': m.name,
        'Stock Actual': m.stock,
    }));
    const inventoryWorksheet = XLSX.utils.json_to_sheet(inventoryData);

    // Hoja de Transacciones
    const transactionData = transactions.map(t => ({
        'ID Transacción': t.id,
        'Fecha y Hora': t.timestamp.toLocaleString(),
        'Tipo': t.type,
        'Material': t.materialName,
        'Cantidad': t.quantity,
        'Entregado por': t.deliveredBy,
        'Recibido por': t.receivedBy,
    }));
    const transactionWorksheet = XLSX.utils.json_to_sheet(transactionData);
    
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, inventoryWorksheet, 'Inventario');
    XLSX.utils.book_append_sheet(workbook, transactionWorksheet, 'Historial de Movimientos');
    
    XLSX.writeFile(workbook, 'Datos_Inventario.xlsx');
  }, [materials, transactions]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Header />
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="flex justify-end mb-6">
            <button
              onClick={handleExportData}
              disabled={materials.length === 0 && transactions.length === 0}
              className="flex items-center gap-2 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              <DownloadIcon className="w-5 h-5" />
              Exportar a Excel
            </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-1 flex flex-col gap-8">
            <LogTransactionForm materials={materials} onLogTransaction={handleLogTransaction} />
            <AddMaterialForm onAddMaterial={handleAddMaterial} />
          </div>

          <div className="lg:col-span-2 flex flex-col gap-8">
            <InventoryList materials={materials} />
            <TransactionHistory transactions={transactions} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
