import { useState, useEffect } from 'react';

type SetValue<T> = T | ((val: T) => T);

function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: SetValue<T>) => void] {
  // Get from local storage then
  // parse stored json or return initialValue
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === "undefined") {
      return initialValue;
    }
    try {
      // Get from local storage by key
      const item = window.localStorage.getItem(key);
      // Parse stored json or if none return initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // If error also return initialValue
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that ...
  // ... persists the new value to localStorage.
  const setValue = (value: SetValue<T>) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      // Save state
      setStoredValue(valueToStore);
      // Save to local storage
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      // A more advanced implementation would handle the error case
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
}

export default useLocalStorage;

// Hook for managing cart in localStorage
export function useCart() {
  const [cart, setCart] = useLocalStorage('cart', {
    id: 'default-cart',
    items: [],
    subtotal: 0,
    taxAmount: 0,
    shippingCost: 0,
    total: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });

  return [cart, setCart] as const;
}

// Hook for managing user preferences
export function useUserPreferences() {
  const [preferences, setPreferences] = useLocalStorage('userPreferences', {
    theme: 'light',
    language: 'fr',
    currency: 'MAD',
    notifications: {
      email: true,
      sms: false,
      push: true
    }
  });

  return [preferences, setPreferences] as const;
}

// Hook for managing recently viewed items
export function useRecentlyViewed<T>(maxItems: number = 10) {
  const [recentItems, setRecentItems] = useLocalStorage<T[]>('recentlyViewed', []);

  const addRecentItem = (item: T) => {
    setRecentItems(prev => {
      // Remove the item if it already exists
      const filtered = prev.filter(prevItem =>
        JSON.stringify(prevItem) !== JSON.stringify(item)
      );
      // Add the new item to the beginning
      const updated = [item, ...filtered];
      // Keep only the most recent items
      return updated.slice(0, maxItems);
    });
  };

  const clearRecentItems = () => {
    setRecentItems([]);
  };

  return {
    recentItems,
    addRecentItem,
    clearRecentItems
  };
}

// Hook for managing form draft data
export function useFormDraft<T>(formKey: string, initialData: T) {
  const [draftData, setDraftData] = useLocalStorage(`formDraft_${formKey}`, initialData);

  const saveDraft = (data: Partial<T>) => {
    setDraftData(prev => ({ ...prev, ...data }));
  };

  const clearDraft = () => {
    setDraftData(initialData);
  };

  return {
    draftData,
    saveDraft,
    clearDraft
  };
}
