export enum TransactionType {
  INGRESS = 'Ingreso',
  EGRESS = 'Egreso',
}

export interface Material {
  id: string;
  name: string;
  stock: number;
  imageUrl?: string;
}

export interface Transaction {
  id: string;
  materialId: string;
  materialName: string;
  type: TransactionType;
  quantity: number;
  deliveredBy: string;
  receivedBy: string;
  timestamp: Date;
}