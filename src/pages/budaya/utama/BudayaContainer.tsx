import React, { useState, useEffect, useMemo } from 'react';
import { fetchBudaya } from '../../../data/api';
import BudayaLayout from './BudayaLayout';
import SectionFilterPanel from './SectionFilterPanel';
import SectionCardList from './SectionCardList';

export default function BudayaContainer() {
  const [budayaList, setBudayaList] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Semua');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchBudaya().then((data) => setBudayaList(data || []));
  }, []);

  const tabs = useMemo(() => {
    const categories = new Set(budayaList.map(e => e.category || 'Budaya'));
    return ['Semua', ...Array.from(categories)];
  }, [budayaList]);

  const filteredBudaya = useMemo(() => {
    return budayaList.filter(item => {
      const name = item.title || item.name || '';
      const location = item.location || '';
      const searchMatch = name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          location.toLowerCase().includes(searchQuery.toLowerCase());
      
      const category = item.category || 'Budaya';
      const tabMatch = activeTab === 'Semua' || category === activeTab;
      
      return searchMatch && tabMatch;
    });
  }, [budayaList, searchQuery, activeTab]);

  return (
    <BudayaLayout 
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
          budayaList={filteredBudaya}
          activeTab={activeTab}
          searchQuery={searchQuery}
        />
      }
    />
  );
}
