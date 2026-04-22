import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Distributor, distributors } from '../data/distributors';

interface Filters {
  status: string;
  territory: string;
  owner: string;
  riskType: string;
}

interface AppContextType {
  selectedDistributor: Distributor | null;
  setSelectedDistributor: (d: Distributor | null) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  filters: Filters;
  setFilters: (f: Filters) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  filteredDistributors: Distributor[];
  region: string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [selectedDistributor, setSelectedDistributor] = useState<Distributor | null>(
    distributors.find(d => d.status === 'At Risk') || null
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<Filters>({ status: '', territory: '', owner: '', riskType: '' });
  const [darkMode, setDarkMode] = useState(false);
  const region = 'West Maharashtra';

  const filteredDistributors = distributors.filter(d => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = !q || d.distributor_name.toLowerCase().includes(q) || d.territory.toLowerCase().includes(q) || d.city_cluster.toLowerCase().includes(q);
    const matchesStatus = !filters.status || d.status === filters.status;
    const matchesTerritory = !filters.territory || d.territory === filters.territory;
    const matchesOwner = !filters.owner || d.recommended_owner === filters.owner;
    return matchesSearch && matchesStatus && matchesTerritory && matchesOwner;
  });

  const toggleDarkMode = () => {
    setDarkMode(prev => {
      const next = !prev;
      if (next) document.documentElement.classList.add('dark');
      else document.documentElement.classList.remove('dark');
      return next;
    });
  };

  return (
    <AppContext.Provider value={{
      selectedDistributor, setSelectedDistributor,
      searchQuery, setSearchQuery,
      filters, setFilters,
      darkMode, toggleDarkMode,
      filteredDistributors,
      region,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
