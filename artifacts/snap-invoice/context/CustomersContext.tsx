import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  createdAt: string;
}

interface CustomersContextType {
  customers: Customer[];
  addCustomer: (customer: Omit<Customer, "id" | "createdAt">) => Promise<void>;
  updateCustomer: (id: string, customer: Omit<Customer, "id" | "createdAt">) => Promise<void>;
  deleteCustomer: (id: string) => Promise<void>;
  getCustomer: (id: string) => Customer | undefined;
}

const CustomersContext = createContext<CustomersContextType>({
  customers: [],
  addCustomer: async () => {},
  updateCustomer: async () => {},
  deleteCustomer: async () => {},
  getCustomer: () => undefined,
});

const STORAGE_KEY = "@customers";

export function CustomersProvider({ children }: { children: React.ReactNode }) {
  const [customers, setCustomers] = useState<Customer[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((data) => {
      if (data) setCustomers(JSON.parse(data));
    });
  }, []);

  const persist = async (data: Customer[]) => {
    setCustomers(data);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  const addCustomer = async (customer: Omit<Customer, "id" | "createdAt">) => {
    const newCustomer: Customer = {
      ...customer,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    await persist([...customers, newCustomer]);
  };

  const updateCustomer = async (id: string, customer: Omit<Customer, "id" | "createdAt">) => {
    const updated = customers.map((c) =>
      c.id === id ? { ...c, ...customer } : c
    );
    await persist(updated);
  };

  const deleteCustomer = async (id: string) => {
    await persist(customers.filter((c) => c.id !== id));
  };

  const getCustomer = (id: string) => customers.find((c) => c.id === id);

  return (
    <CustomersContext.Provider
      value={{ customers, addCustomer, updateCustomer, deleteCustomer, getCustomer }}
    >
      {children}
    </CustomersContext.Provider>
  );
}

export function useCustomers() {
  return useContext(CustomersContext);
}
