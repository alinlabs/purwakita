import React, { useState, useEffect, useMemo } from 'react';
import { fetchKuliner } from '../../../data/api';
import KulinerLayout from './KulinerLayout';
import SectionFilterPanel from './SectionFilterPanel';
import SectionCardList from './SectionCardList';

export default function KulinerContainer() {
  const [kulinerList, setKulinerList] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Semua');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchKuliner().then((data) => setKulinerList(data || []));
  }, []);

  const tabs = useMemo(() => {
    const categories = new Set(kulinerList.map(e => e.category || e.type || 'Kuliner'));
    return ['Semua', ...Array.from(categories)];
  }, [kulinerList]);

  const filteredKuliner = useMemo(() => {
    return kulinerList.filter(item => {
      const name = item.title || item.name || '';
      const location = item.location || '';
      const searchMatch = name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          location.toLowerCase().includes(searchQuery.toLowerCase());
      
      const category = item.category || item.type || 'Kuliner';
      const tabMatch = activeTab === 'Semua' || category === activeTab;
      
      return searchMatch && tabMatch;
    });
  }, [kulinerList, searchQuery, activeTab]);

  return (
    <KulinerLayout 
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
          kulinerList={filteredKuliner}
          activeTab={activeTab}
          searchQuery={searchQuery}
        />
      }
    />
  );
}
