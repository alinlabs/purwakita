import React, { useState, useEffect, useMemo } from 'react';
import { fetchWisata } from '../../../data/api';
import WisataLayout from './WisataLayout';
import SectionFilterPanel from './SectionFilterPanel';
import SectionCardList from './SectionCardList';

export default function WisataContainer() {
  const [wisataList, setWisataList] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Semua');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchWisata().then((data) => setWisataList(data || []));
  }, []);

  const tabs = useMemo(() => {
    const categories = new Set(wisataList.map(e => e.category || 'Wisata'));
    return ['Semua', ...Array.from(categories)];
  }, [wisataList]);

  const filteredWisata = useMemo(() => {
    return wisataList.filter(item => {
      const name = item.title || item.name || '';
      const location = item.location || '';
      const searchMatch = name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          location.toLowerCase().includes(searchQuery.toLowerCase());
      
      const category = item.category || 'Wisata';
      const tabMatch = activeTab === 'Semua' || category === activeTab;
      
      return searchMatch && tabMatch;
    });
  }, [wisataList, searchQuery, activeTab]);

  return (
    <WisataLayout 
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
          wisataList={filteredWisata}
          activeTab={activeTab}
          searchQuery={searchQuery}
        />
      }
    />
  );
}
