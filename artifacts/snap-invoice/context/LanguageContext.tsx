import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "ar" | "fr" | "en";

interface Translations {
  // Nav
  home: string;
  customers: string;
  products: string;
  invoices: string;
  settings: string;
  // Dashboard
  dashboard: string;
  totalRevenue: string;
  totalInvoices: string;
  totalCustomers: string;
  totalProducts: string;
  recentInvoices: string;
  noInvoicesYet: string;
  // Customers
  addCustomer: string;
  editCustomer: string;
  deleteCustomer: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  noCustomers: string;
  addFirstCustomer: string;
  // Products
  addProduct: string;
  editProduct: string;
  deleteProduct: string;
  price: string;
  description: string;
  noProducts: string;
  addFirstProduct: string;
  // Invoice
  createInvoice: string;
  selectCustomer: string;
  selectProducts: string;
  quantity: string;
  total: string;
  generateInvoice: string;
  invoicePreview: string;
  shareInvoice: string;
  copyInvoice: string;
  noCustomerSelected: string;
  noProductsSelected: string;
  // Settings
  language: string;
  currency: string;
  darkMode: string;
  invoiceLanguage: string;
  // Actions
  save: string;
  cancel: string;
  delete: string;
  edit: string;
  confirm: string;
  search: string;
  // Misc
  appName: string;
  copied: string;
  deleteConfirm: string;
  yes: string;
  no: string;
  da: string;
  thankYou: string;
}

const translations: Record<Language, Translations> = {
  ar: {
    home: "الرئيسية",
    customers: "العملاء",
    products: "المنتجات",
    invoices: "الفواتير",
    settings: "الإعدادات",
    dashboard: "لوحة التحكم",
    totalRevenue: "إجمالي الأرباح",
    totalInvoices: "عدد الفواتير",
    totalCustomers: "عدد العملاء",
    totalProducts: "عدد المنتجات",
    recentInvoices: "آخر الفواتير",
    noInvoicesYet: "لا توجد فواتير بعد",
    addCustomer: "إضافة عميل",
    editCustomer: "تعديل عميل",
    deleteCustomer: "حذف عميل",
    name: "الاسم",
    phone: "الهاتف",
    address: "العنوان",
    city: "المدينة",
    noCustomers: "لا يوجد عملاء",
    addFirstCustomer: "أضف أول عميل",
    addProduct: "إضافة منتج",
    editProduct: "تعديل منتج",
    deleteProduct: "حذف منتج",
    price: "السعر",
    description: "الوصف",
    noProducts: "لا توجد منتجات",
    addFirstProduct: "أضف أول منتج",
    createInvoice: "إنشاء فاتورة",
    selectCustomer: "اختر عميلاً",
    selectProducts: "اختر المنتجات",
    quantity: "الكمية",
    total: "المجموع",
    generateInvoice: "إنشاء الفاتورة",
    invoicePreview: "معاينة الفاتورة",
    shareInvoice: "مشاركة الفاتورة",
    copyInvoice: "نسخ الفاتورة",
    noCustomerSelected: "الرجاء اختيار عميل",
    noProductsSelected: "الرجاء اختيار منتج واحد على الأقل",
    language: "اللغة",
    currency: "العملة",
    darkMode: "الوضع الليلي",
    invoiceLanguage: "لغة الفاتورة",
    save: "حفظ",
    cancel: "إلغاء",
    delete: "حذف",
    edit: "تعديل",
    confirm: "تأكيد",
    search: "بحث",
    appName: "سناب إنفويس",
    copied: "تم النسخ",
    deleteConfirm: "هل أنت متأكد من الحذف؟",
    yes: "نعم",
    no: "لا",
    da: "دج",
    thankYou: "شكراً لثقتكم",
  },
  fr: {
    home: "Accueil",
    customers: "Clients",
    products: "Produits",
    invoices: "Factures",
    settings: "Paramètres",
    dashboard: "Tableau de bord",
    totalRevenue: "Revenu total",
    totalInvoices: "Total factures",
    totalCustomers: "Total clients",
    totalProducts: "Total produits",
    recentInvoices: "Factures récentes",
    noInvoicesYet: "Aucune facture",
    addCustomer: "Ajouter client",
    editCustomer: "Modifier client",
    deleteCustomer: "Supprimer client",
    name: "Nom",
    phone: "Téléphone",
    address: "Adresse",
    city: "Ville",
    noCustomers: "Aucun client",
    addFirstCustomer: "Ajouter premier client",
    addProduct: "Ajouter produit",
    editProduct: "Modifier produit",
    deleteProduct: "Supprimer produit",
    price: "Prix",
    description: "Description",
    noProducts: "Aucun produit",
    addFirstProduct: "Ajouter premier produit",
    createInvoice: "Créer facture",
    selectCustomer: "Sélectionner client",
    selectProducts: "Sélectionner produits",
    quantity: "Quantité",
    total: "Total",
    generateInvoice: "Générer la facture",
    invoicePreview: "Aperçu facture",
    shareInvoice: "Partager la facture",
    copyInvoice: "Copier la facture",
    noCustomerSelected: "Veuillez sélectionner un client",
    noProductsSelected: "Veuillez sélectionner au moins un produit",
    language: "Langue",
    currency: "Devise",
    darkMode: "Mode sombre",
    invoiceLanguage: "Langue de la facture",
    save: "Enregistrer",
    cancel: "Annuler",
    delete: "Supprimer",
    edit: "Modifier",
    confirm: "Confirmer",
    search: "Rechercher",
    appName: "SnapInvoice",
    copied: "Copié",
    deleteConfirm: "Êtes-vous sûr de vouloir supprimer?",
    yes: "Oui",
    no: "Non",
    da: "DA",
    thankYou: "Merci pour votre confiance",
  },
  en: {
    home: "Home",
    customers: "Customers",
    products: "Products",
    invoices: "Invoices",
    settings: "Settings",
    dashboard: "Dashboard",
    totalRevenue: "Total Revenue",
    totalInvoices: "Total Invoices",
    totalCustomers: "Total Customers",
    totalProducts: "Total Products",
    recentInvoices: "Recent Invoices",
    noInvoicesYet: "No invoices yet",
    addCustomer: "Add Customer",
    editCustomer: "Edit Customer",
    deleteCustomer: "Delete Customer",
    name: "Name",
    phone: "Phone",
    address: "Address",
    city: "City",
    noCustomers: "No customers",
    addFirstCustomer: "Add first customer",
    addProduct: "Add Product",
    editProduct: "Edit Product",
    deleteProduct: "Delete Product",
    price: "Price",
    description: "Description",
    noProducts: "No products",
    addFirstProduct: "Add first product",
    createInvoice: "Create Invoice",
    selectCustomer: "Select Customer",
    selectProducts: "Select Products",
    quantity: "Quantity",
    total: "Total",
    generateInvoice: "Generate Invoice",
    invoicePreview: "Invoice Preview",
    shareInvoice: "Share Invoice",
    copyInvoice: "Copy Invoice",
    noCustomerSelected: "Please select a customer",
    noProductsSelected: "Please select at least one product",
    language: "Language",
    currency: "Currency",
    darkMode: "Dark Mode",
    invoiceLanguage: "Invoice Language",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    confirm: "Confirm",
    search: "Search",
    appName: "SnapInvoice",
    copied: "Copied",
    deleteConfirm: "Are you sure you want to delete?",
    yes: "Yes",
    no: "No",
    da: "DA",
    thankYou: "Thank you for your trust",
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "ar",
  setLanguage: () => {},
  t: translations.ar,
  isRTL: true,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("ar");

  useEffect(() => {
    AsyncStorage.getItem("@language").then((stored) => {
      if (stored && (stored === "ar" || stored === "fr" || stored === "en")) {
        setLanguageState(stored as Language);
      }
    });
  }, []);

  const setLanguage = async (lang: Language) => {
    setLanguageState(lang);
    await AsyncStorage.setItem("@language", lang);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: translations[language],
        isRTL: language === "ar",
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
