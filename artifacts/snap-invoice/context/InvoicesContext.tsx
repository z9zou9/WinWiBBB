import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

export interface InvoiceItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  customerCity: string;
  items: InvoiceItem[];
  total: number;
  currency: string;
  createdAt: string;
}

interface InvoicesContextType {
  invoices: Invoice[];
  addInvoice: (invoice: Omit<Invoice, "id" | "invoiceNumber" | "createdAt">) => Promise<Invoice>;
  deleteInvoice: (id: string) => Promise<void>;
  getInvoice: (id: string) => Invoice | undefined;
  totalRevenue: number;
}

const InvoicesContext = createContext<InvoicesContextType>({
  invoices: [],
  addInvoice: async () => ({} as Invoice),
  deleteInvoice: async () => {},
  getInvoice: () => undefined,
  totalRevenue: 0,
});

const STORAGE_KEY = "@invoices";
const COUNTER_KEY = "@invoice_counter";

export function InvoicesProvider({ children }: { children: React.ReactNode }) {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [counter, setCounter] = useState(1);

  useEffect(() => {
    Promise.all([
      AsyncStorage.getItem(STORAGE_KEY),
      AsyncStorage.getItem(COUNTER_KEY),
    ]).then(([data, cnt]) => {
      if (data) setInvoices(JSON.parse(data));
      if (cnt) setCounter(parseInt(cnt, 10));
    });
  }, []);

  const persist = async (data: Invoice[], newCounter: number) => {
    setInvoices(data);
    setCounter(newCounter);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    await AsyncStorage.setItem(COUNTER_KEY, newCounter.toString());
  };

  const addInvoice = async (invoice: Omit<Invoice, "id" | "invoiceNumber" | "createdAt">) => {
    const newInvoice: Invoice = {
      ...invoice,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      invoiceNumber: `INV-${String(counter).padStart(4, "0")}`,
      createdAt: new Date().toISOString(),
    };
    await persist([newInvoice, ...invoices], counter + 1);
    return newInvoice;
  };

  const deleteInvoice = async (id: string) => {
    const updated = invoices.filter((i) => i.id !== id);
    await persist(updated, counter);
  };

  const getInvoice = (id: string) => invoices.find((i) => i.id === id);

  const totalRevenue = invoices.reduce((sum, inv) => sum + inv.total, 0);

  return (
    <InvoicesContext.Provider
      value={{ invoices, addInvoice, deleteInvoice, getInvoice, totalRevenue }}
    >
      {children}
    </InvoicesContext.Provider>
  );
}

export function useInvoices() {
  return useContext(InvoicesContext);
}
