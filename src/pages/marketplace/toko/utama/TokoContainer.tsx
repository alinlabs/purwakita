import React, { useState, useEffect, useMemo } from 'react';
import { fetchToko } from '../../../../data/api';
import TokoLayout from './TokoLayout';
import SectionFilterToko from './SectionFilterToko';
import SectionCardListToko from './SectionCardListToko';

export default function TokoContainer() {
  const [tokoList, setTokoList] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // In actual implementation, data might come from fetchToko
    // Since fetchToko might not be formally defined in every version, we wrap safely
    try {
      if (typeof fetchToko === 'function') {
        fetchToko().then(data => setTokoList(data || []));
      } else {
        // Mock fallback if api.ts doesnt have fetchToko currently
        setTokoList([]);
      }
    } catch(e) {
      console.error("Gagal mendapatkan data toko", e);
    }
  }, []);

  const filteredToko = useMemo(() => {
    return tokoList.filter(item => {
      const name = item.title || item.name || '';
      return name.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [tokoList, searchQuery]);

  return (
    <TokoLayout 
      filterPanel={
        <SectionFilterToko 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
      }
      cardList={
        <SectionCardListToko 
          tokoList={filteredToko}
        />
      }
    />
  );
}
