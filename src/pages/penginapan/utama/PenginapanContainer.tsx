import React, { useState, useEffect, useMemo } from 'react';
import { fetchPenginapan } from '../../../data/api';
import PenginapanLayout from './PenginapanLayout';
import SectionFilterPanel from './SectionFilterPanel';
import SectionCardList from './SectionCardList';

export default function PenginapanContainer() {
  const [penginapanList, setPenginapanList] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Semua');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchPenginapan().then((data) => setPenginapanList(data || []));
  }, []);

  const tabs = useMemo(() => {
    const categories = new Set(penginapanList.map(e => e.category || e.type || 'Penginapan'));
    return ['Semua', ...Array.from(categories)];
  }, [penginapanList]);

  const filteredPenginapan = useMemo(() => {
    return penginapanList.filter(item => {
      const name = item.title || item.name || '';
      const location = item.location || '';
      const searchMatch = name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          location.toLowerCase().includes(searchQuery.toLowerCase());
      
      const category = item.category || item.type || 'Penginapan';
      const tabMatch = activeTab === 'Semua' || category === activeTab;
      
      return searchMatch && tabMatch;
    });
  }, [penginapanList, searchQuery, activeTab]);

  return (
    <PenginapanLayout 
      filterPanel={
        <SectionFilterPanel 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          tabs={tabs}
          showFilters={showFilters}
          setShowFilters={setShowFilters}
        />
      }
      cardList={
        <SectionCardList 
          penginapanList={filteredPenginapan}
          activeTab={activeTab}
          searchQuery={searchQuery}
        />
      }
    />
  );
}
