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
  // Categories
  categories: string;
  addCategory: string;
  editCategory: string;
  manageCategories: string;
  allCategories: string;
  category: string;
  noCategory: string;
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
  // Dashboard – Revenue
  today: string;
  thisWeek: string;
  thisMonth: string;
  allTime: string;
  last7Days: string;
  topCustomers: string;
  topProducts: string;
  seeAll: string;
  avgInvoice: string;
  noTopCustomers: string;
  noTopProducts: string;
  createFirstInvoice: string;
  invoicesLabel: string;
  unitsSold: string;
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
    categories: "الفئات",
    addCategory: "إضافة فئة",
    editCategory: "تعديل الفئة",
    manageCategories: "إدارة الفئات",
    allCategories: "الكل",
    category: "الفئة",
    noCategory: "بدون فئة",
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
    today: "اليوم",
    thisWeek: "هذا الأسبوع",
    thisMonth: "هذا الشهر",
    allTime: "كل الوقت",
    last7Days: "آخر 7 أيام",
    topCustomers: "أفضل العملاء",
    topProducts: "أفضل المنتجات",
    seeAll: "عرض الكل",
    avgInvoice: "متوسط الفاتورة",
    noTopCustomers: "لا توجد فواتير بعد",
    noTopProducts: "لا توجد فواتير بعد",
    createFirstInvoice: "أنشئ أول فاتورة",
    invoicesLabel: "فاتورة",
    unitsSold: "وحدة مباعة",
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
    categories: "Catégories",
    addCategory: "Ajouter catégorie",
    editCategory: "Modifier catégorie",
    manageCategories: "Gérer les catégories",
    allCategories: "Tous",
    category: "Catégorie",
    noCategory: "Sans catégorie",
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
    today: "Aujourd'hui",
    thisWeek: "Cette semaine",
    thisMonth: "Ce mois",
    allTime: "Tout le temps",
    last7Days: "7 derniers jours",
    topCustomers: "Meilleurs clients",
    topProducts: "Meilleurs produits",
    seeAll: "Voir tout",
    avgInvoice: "Moy. Facture",
    noTopCustomers: "Aucune facture pour l'instant",
    noTopProducts: "Aucune facture pour l'instant",
    createFirstInvoice: "Créez votre première facture",
    invoicesLabel: "facture",
    unitsSold: "unité vendue",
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
    categories: "Categories",
    addCategory: "Add category",
    editCategory: "Edit category",
    manageCategories: "Manage categories",
    allCategories: "All",
    category: "Category",
    noCategory: "No category",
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
    today: "Today",
    thisWeek: "This Week",
    thisMonth: "This Month",
    allTime: "All Time",
    last7Days: "Last 7 Days",
    topCustomers: "Top Customers",
    topProducts: "Top Products",
    seeAll: "See all",
    avgInvoice: "Avg Invoice",
    noTopCustomers: "No invoices yet — top customers will appear here",
    noTopProducts: "No invoices yet — top products will appear here",
    createFirstInvoice: "Create your first invoice",
    invoicesLabel: "invoice",
    unitsSold: "units sold",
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
