import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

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

export interface DailyRevenue {
  date: string;
  total: number;
  label: string;
}

export interface TopCustomer {
  customerId: string;
  customerName: string;
  invoiceCount: number;
  total: number;
}

export interface TopProduct {
  productId: string;
  productName: string;
  unitsSold: number;
  total: number;
}

interface InvoicesContextType {
  invoices: Invoice[];
  addInvoice: (invoice: Omit<Invoice, "id" | "invoiceNumber" | "createdAt">) => Promise<Invoice>;
  deleteInvoice: (id: string) => Promise<void>;
  getInvoice: (id: string) => Invoice | undefined;
  totalRevenue: number;
  todayRevenue: number;
  weekRevenue: number;
  monthRevenue: number;
  averageInvoiceValue: number;
  last7DaysRevenue: DailyRevenue[];
  topCustomers: TopCustomer[];
  topProducts: TopProduct[];
  getRevenueForPeriod: (start: Date, end: Date) => number;
}

const InvoicesContext = createContext<InvoicesContextType>({
  invoices: [],
  addInvoice: async () => ({} as Invoice),
  deleteInvoice: async () => {},
  getInvoice: () => undefined,
  totalRevenue: 0,
  todayRevenue: 0,
  weekRevenue: 0,
  monthRevenue: 0,
  averageInvoiceValue: 0,
  last7DaysRevenue: [],
  topCustomers: [],
  topProducts: [],
  getRevenueForPeriod: () => 0,
});

const STORAGE_KEY = "@invoices";
const COUNTER_KEY = "@invoice_counter";

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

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

  const getRevenueForPeriod = (start: Date, end: Date): number => {
    return invoices
      .filter((inv) => {
        const d = new Date(inv.createdAt);
        return d >= start && d <= end;
      })
      .reduce((sum, inv) => sum + inv.total, 0);
  };

  const derived = useMemo(() => {
    const now = new Date();
    const todayStart = startOfDay(now);
    const todayEnd = new Date(todayStart.getTime() + 86400000 - 1);

    const weekStart = new Date(todayStart);
    weekStart.setDate(todayStart.getDate() - todayStart.getDay());

    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const totalRevenue = invoices.reduce((sum, inv) => sum + inv.total, 0);

    const todayRevenue = invoices
      .filter((inv) => new Date(inv.createdAt) >= todayStart && new Date(inv.createdAt) <= todayEnd)
      .reduce((sum, inv) => sum + inv.total, 0);

    const weekEnd = new Date(weekStart.getTime() + 7 * 86400000 - 1);
    const weekRevenue = invoices
      .filter((inv) => { const d = new Date(inv.createdAt); return d >= weekStart && d <= weekEnd; })
      .reduce((sum, inv) => sum + inv.total, 0);

    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
    const monthRevenue = invoices
      .filter((inv) => { const d = new Date(inv.createdAt); return d >= monthStart && d <= monthEnd; })
      .reduce((sum, inv) => sum + inv.total, 0);

    const averageInvoiceValue = invoices.length > 0 ? totalRevenue / invoices.length : 0;

    const last7DaysRevenue: DailyRevenue[] = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(todayStart);
      d.setDate(todayStart.getDate() - (6 - i));
      const dayStart = new Date(d);
      const dayEnd = new Date(d.getTime() + 86400000 - 1);
      const total = invoices
        .filter((inv) => {
          const cd = new Date(inv.createdAt);
          return cd >= dayStart && cd <= dayEnd;
        })
        .reduce((sum, inv) => sum + inv.total, 0);
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      return {
        date: d.toISOString().split("T")[0],
        total,
        label: days[d.getDay()],
      };
    });

    const customerMap = new Map<string, TopCustomer>();
    for (const inv of invoices) {
      const existing = customerMap.get(inv.customerId);
      if (existing) {
        existing.total += inv.total;
        existing.invoiceCount += 1;
      } else {
        customerMap.set(inv.customerId, {
          customerId: inv.customerId,
          customerName: inv.customerName,
          invoiceCount: 1,
          total: inv.total,
        });
      }
    }
    const topCustomers = Array.from(customerMap.values())
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);

    const productMap = new Map<string, TopProduct>();
    for (const inv of invoices) {
      for (const item of inv.items) {
        const existing = productMap.get(item.productId);
        if (existing) {
          existing.unitsSold += item.quantity;
          existing.total += item.price * item.quantity;
        } else {
          productMap.set(item.productId, {
            productId: item.productId,
            productName: item.productName,
            unitsSold: item.quantity,
            total: item.price * item.quantity,
          });
        }
      }
    }
    const topProducts = Array.from(productMap.values())
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);

    return {
      totalRevenue,
      todayRevenue,
      weekRevenue,
      monthRevenue,
      averageInvoiceValue,
      last7DaysRevenue,
      topCustomers,
      topProducts,
    };
  }, [invoices]);

  return (
    <InvoicesContext.Provider
      value={{
        invoices,
        addInvoice,
        deleteInvoice,
        getInvoice,
        getRevenueForPeriod,
        ...derived,
      }}
    >
      {children}
    </InvoicesContext.Provider>
  );
}

export function useInvoices() {
  return useContext(InvoicesContext);
}
