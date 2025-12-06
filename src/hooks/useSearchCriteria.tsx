import React, { createContext, useState, useContext } from 'react';
import { boolean } from 'yup';

// Define the shape of our context's value
interface SearchContextType {
  Filterdata: any[];
  setFilterdata: (data: any[]) => void;
  AllMatchesData: any[];  // Store all matches data
  setAllMatchesData: (data: any[]) => void;  // Function to update all matches data
  TotalCount: number | null; // Allow null
  setTotalCount: (count: number | null) => void;
  // sortByCriteria: any;
  // setSortByCriteria: (criteria: any) => void;
  sortByCriteria: { sortBy: string; range: string } | null;
  setSortByCriteria: (criteria: { sortBy: string; range: string } | null) => void;
}

// Create the context with default values
const SearchContext = createContext<SearchContextType | undefined>(undefined);

// Create a provider component to wrap your application
export const SearchProfileProvider: React.FC = ({ children }: any) => {
  const [Filterdata, setFilterdata] = useState<any[]>([]);  // Replace `any[]` with the type of your data
  const [AllMatchesData, setAllMatchesData] = useState<any[]>([]);  // Store all matches data
  const [TotalCount, setTotalCount] = useState<number | null>(null); // Initialize with null
  const [sortByCriteria, setSortByCriteria] = useState<any>(null);

  return (
    <SearchContext.Provider value={{ Filterdata, setFilterdata, AllMatchesData, setAllMatchesData,TotalCount, setTotalCount,sortByCriteria,setSortByCriteria}}>
      {children}
    </SearchContext.Provider>
  );
};

// Custom hook to use the SearchContext
export const useSearchContext = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearchContext must be used within a SearchProfileProvider');
  }
  return context;
};
