import React, { useState } from "react";
import {
  Settings,
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Download,
  Upload,
  Trash2,
  Save,
  Eye,
  EyeOff,
  Mail,
  Phone,
  MapPin,
  Building,
  CreditCard,
  Truck,
  Package,
} from "lucide-react";

interface UserSettings {
  profile: {
    name: string;
    email: string;
    phone: string;
    address: string;
    company: string;
  };
  notifications: {
    emailOrders: boolean;
    emailInvoices: boolean;
    smsOrders: boolean;
    pushNotifications: boolean;
  };
  business: {
    companyName: string;
    taxId: string;
    address: string;
    phone: string;
    email: string;
  };
  shipping: {
    freeShippingThreshold: number;
    standardShippingCost: number;
    expressShippingCost: number;
    defaultDeliveryDays: number;
  };
  taxes: {
    defaultTaxRate: number;
    taxIncluded: boolean;
  };
  appearance: {
    theme: "light" | "dark" | "auto";
    language: string;
    currency: string;
  };
}

export default function ParameterDashboard() {
  const [activeTab, setActiveTab] = useState<string>("profile");
  const [showPassword, setShowPassword] = useState(false);
  const [isModified, setIsModified] = useState(false);

  const [settings, setSettings] = useState<UserSettings>({
    profile: {
      name: "Mohammed Bennani",
      email: "mohammed@oliveoil-maroc.com",
      phone: "+212 6 12 34 56 78",
      address: "123 Avenue Hassan II, Casablanca, Maroc",
      company: "Olives du Maroc SARL",
    },
    notifications: {
      emailOrders: true,
      emailInvoices: true,
      smsOrders: false,
      pushNotifications: true,
    },
    business: {
      companyName: "Olives du Maroc SARL",
      taxId: "123456789",
      address: "123 Avenue Hassan II, Casablanca, Maroc",
      phone: "+212 5 22 12 34 56",
      email: "contact@oliveoil-maroc.com",
    },
    shipping: {
      freeShippingThreshold: 500,
      standardShippingCost: 30,
      expressShippingCost: 60,
      defaultDeliveryDays: 3,
    },
    taxes: {
      defaultTaxRate: 20,
      taxIncluded: true,
    },
    appearance: {
      theme: "light",
      language: "fr",
      currency: "MAD",
    },
  });

  const tabs = [
    { id: "profile", label: "Profil", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "business", label: "Entreprise", icon: Building },
    { id: "shipping", label: "Livraison", icon: Truck },
    { id: "taxes", label: "Taxes", icon: CreditCard },
    { id: "appearance", label: "Apparence", icon: Palette },
    { id: "security", label: "Sécurité", icon: Shield },
    { id: "data", label: "Données", icon: Package },
  ];

  const handleSettingsChange = (
    section: keyof UserSettings,
    field: string,
    value: any,
  ) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
    setIsModified(true);
  };

  const handleSave = () => {
    // Here you would save to backend
    console.log("Saving settings:", settings);
    setIsModified(false);
    alert("Paramètres sauvegardés avec succès!");
  };

  const handleExportData = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "settings.json";
    link.click();
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "profile":
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Informations personnelles
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom complet
                </label>
                <input
                  type="text"
                  value={settings.profile.name}
                  onChange={(e) =>
                    handleSettingsChange("profile", "name", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={settings.profile.email}
                  onChange={(e) =>
                    handleSettingsChange("profile", "email", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Téléphone
                </label>
                <input
                  type="tel"
                  value={settings.profile.phone}
                  onChange={(e) =>
                    handleSettingsChange("profile", "phone", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Entreprise
                </label>
                <input
                  type="text"
                  value={settings.profile.company}
                  onChange={(e) =>
                    handleSettingsChange("profile", "company", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Adresse
              </label>
              <textarea
                rows={3}
                value={settings.profile.address}
                onChange={(e) =>
                  handleSettingsChange("profile", "address", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        );

      case "notifications":
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Préférences de notification
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Mail size={20} className="text-gray-400" />
                  <div>
                    <div className="font-medium text-gray-900">
                      Notifications par email - Commandes
                    </div>
                    <div className="text-sm text-gray-600">
                      Recevoir des emails pour les nouvelles commandes
                    </div>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.notifications.emailOrders}
                    onChange={(e) =>
                      handleSettingsChange(
                        "notifications",
                        "emailOrders",
                        e.target.checked,
                      )
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Mail size={20} className="text-gray-400" />
                  <div>
                    <div className="font-medium text-gray-900">
                      Notifications par email - Factures
                    </div>
                    <div className="text-sm text-gray-600">
                      Recevoir des emails pour les factures
                    </div>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.notifications.emailInvoices}
                    onChange={(e) =>
                      handleSettingsChange(
                        "notifications",
                        "emailInvoices",
                        e.target.checked,
                      )
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Phone size={20} className="text-gray-400" />
                  <div>
                    <div className="font-medium text-gray-900">
                      Notifications SMS
                    </div>
                    <div className="text-sm text-gray-600">
                      Recevoir des SMS pour les commandes importantes
                    </div>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.notifications.smsOrders}
                    onChange={(e) =>
                      handleSettingsChange(
                        "notifications",
                        "smsOrders",
                        e.target.checked,
                      )
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Bell size={20} className="text-gray-400" />
                  <div>
                    <div className="font-medium text-gray-900">
                      Notifications Push
                    </div>
                    <div className="text-sm text-gray-600">
                      Notifications en temps réel dans l'application
                    </div>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.notifications.pushNotifications}
                    onChange={(e) =>
                      handleSettingsChange(
                        "notifications",
                        "pushNotifications",
                        e.target.checked,
                      )
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>
        );

      case "business":
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Informations entreprise
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom de l'entreprise
                </label>
                <input
                  type="text"
                  value={settings.business.companyName}
                  onChange={(e) =>
                    handleSettingsChange(
                      "business",
                      "companyName",
                      e.target.value,
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Numéro fiscal
                </label>
                <input
                  type="text"
                  value={settings.business.taxId}
                  onChange={(e) =>
                    handleSettingsChange("business", "taxId", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email professionnel
                </label>
                <input
                  type="email"
                  value={settings.business.email}
                  onChange={(e) =>
                    handleSettingsChange("business", "email", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Téléphone professionnel
                </label>
                <input
                  type="tel"
                  value={settings.business.phone}
                  onChange={(e) =>
                    handleSettingsChange("business", "phone", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Adresse de l'entreprise
              </label>
              <textarea
                rows={3}
                value={settings.business.address}
                onChange={(e) =>
                  handleSettingsChange("business", "address", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        );

      case "shipping":
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Paramètres de livraison
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Seuil livraison gratuite (DH)
                </label>
                <input
                  type="number"
                  value={settings.shipping.freeShippingThreshold}
                  onChange={(e) =>
                    handleSettingsChange(
                      "shipping",
                      "freeShippingThreshold",
                      Number(e.target.value),
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Coût livraison standard (DH)
                </label>
                <input
                  type="number"
                  value={settings.shipping.standardShippingCost}
                  onChange={(e) =>
                    handleSettingsChange(
                      "shipping",
                      "standardShippingCost",
                      Number(e.target.value),
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Coût livraison express (DH)
                </label>
                <input
                  type="number"
                  value={settings.shipping.expressShippingCost}
                  onChange={(e) =>
                    handleSettingsChange(
                      "shipping",
                      "expressShippingCost",
                      Number(e.target.value),
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Délai de livraison par défaut (jours)
                </label>
                <input
                  type="number"
                  value={settings.shipping.defaultDeliveryDays}
                  onChange={(e) =>
                    handleSettingsChange(
                      "shipping",
                      "defaultDeliveryDays",
                      Number(e.target.value),
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        );

      case "taxes":
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Paramètres de taxation
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Taux de TVA par défaut (%)
                </label>
                <input
                  type="number"
                  value={settings.taxes.defaultTaxRate}
                  onChange={(e) =>
                    handleSettingsChange(
                      "taxes",
                      "defaultTaxRate",
                      Number(e.target.value),
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">Prix TTC</div>
                  <div className="text-sm text-gray-600">
                    Afficher les prix toutes taxes comprises
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.taxes.taxIncluded}
                    onChange={(e) =>
                      handleSettingsChange(
                        "taxes",
                        "taxIncluded",
                        e.target.checked,
                      )
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>
        );

      case "appearance":
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Préférences d'affichage
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Thème
                </label>
                <select
                  value={settings.appearance.theme}
                  onChange={(e) =>
                    handleSettingsChange("appearance", "theme", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="light">Clair</option>
                  <option value="dark">Sombre</option>
                  <option value="auto">Automatique</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Langue
                </label>
                <select
                  value={settings.appearance.language}
                  onChange={(e) =>
                    handleSettingsChange(
                      "appearance",
                      "language",
                      e.target.value,
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="fr">Français</option>
                  <option value="ar">العربية</option>
                  <option value="en">English</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Devise
                </label>
                <select
                  value={settings.appearance.currency}
                  onChange={(e) =>
                    handleSettingsChange(
                      "appearance",
                      "currency",
                      e.target.value,
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="MAD">Dirham Marocain (MAD)</option>
                  <option value="EUR">Euro (EUR)</option>
                  <option value="USD">Dollar US (USD)</option>
                </select>
              </div>
            </div>
          </div>
        );

      case "security":
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Sécurité du compte
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-3">
                  Changer le mot de passe
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mot de passe actuel
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      >
                        {showPassword ? (
                          <EyeOff size={16} className="text-gray-400" />
                        ) : (
                          <Eye size={16} className="text-gray-400" />
                        )}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nouveau mot de passe
                    </label>
                    <input
                      type="password"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Confirmer le nouveau mot de passe
                    </label>
                    <input
                      type="password"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Changer le mot de passe
                  </button>
                </div>
              </div>

              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <h4 className="font-medium text-yellow-800 mb-2">
                  Authentification à deux facteurs
                </h4>
                <p className="text-sm text-yellow-700 mb-3">
                  Activez l'authentification à deux facteurs pour renforcer la
                  sécurité de votre compte.
                </p>
                <button className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors">
                  Activer 2FA
                </button>
              </div>

              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <h4 className="font-medium text-red-800 mb-2">
                  Sessions actives
                </h4>
                <p className="text-sm text-red-700 mb-3">
                  Gérez les sessions actives de votre compte sur différents
                  appareils.
                </p>
                <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                  Voir les sessions
                </button>
              </div>
            </div>
          </div>
        );

      case "data":
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Gestion des données
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-medium text-blue-800 mb-2">
                  Exporter mes données
                </h4>
                <p className="text-sm text-blue-700 mb-3">
                  Téléchargez une copie de toutes vos données (commandes,
                  factures, produits).
                </p>
                <button
                  onClick={handleExportData}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Download size={16} />
                  <span>Exporter les données</span>
                </button>
              </div>

              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-medium text-green-800 mb-2">
                  Importer des données
                </h4>
                <p className="text-sm text-green-700 mb-3">
                  Importez des données depuis un fichier CSV ou JSON.
                </p>
                <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  <Upload size={16} />
                  <span>Importer des données</span>
                </button>
              </div>

              <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                <h4 className="font-medium text-gray-800 mb-2">
                  Sauvegarde automatique
                </h4>
                <p className="text-sm text-gray-700 mb-3">
                  Configurez des sauvegardes automatiques de vos données.
                </p>
                <button className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                  Configurer la sauvegarde
                </button>
              </div>

              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <h4 className="font-medium text-red-800 mb-2">
                  Supprimer le compte
                </h4>
                <p className="text-sm text-red-700 mb-3">
                  Supprimez définitivement votre compte et toutes vos données.
                  Cette action est irréversible.
                </p>
                <button className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                  <Trash2 size={16} />
                  <span>Supprimer le compte</span>
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Paramètres
            </h1>
            <p className="text-gray-600">
              Gérez vos préférences et paramètres du compte
            </p>
          </div>
          {isModified && (
            <button
              onClick={handleSave}
              className="mt-4 sm:mt-0 flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
            >
              <Save size={20} />
              <span>Sauvegarder</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border p-2">
              <nav className="space-y-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                        activeTab === tab.id
                          ? "bg-blue-50 text-blue-700 border-blue-200"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <Icon size={18} />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              {renderTabContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
