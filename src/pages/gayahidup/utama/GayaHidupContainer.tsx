import React, { useState, useEffect, useMemo } from 'react';
import { fetchLifestyle } from '../../../data/api';
import GayaHidupLayout from './GayaHidupLayout';
import SectionFilterGayaHidup from './SectionFilterGayaHidup';
import SectionCardListGayaHidup from './SectionCardListGayaHidup';

export default function GayaHidupContainer() {
  const [dataList, setDataList] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Semua');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    try {
      if (typeof fetchLifestyle === 'function') {
        fetchLifestyle().then(data => setDataList(data || []));
      }
    } catch(err) {
      console.error(err);
    }
  }, []);

  const tabs = useMemo(() => {
    const categories = new Set(dataList.map(e => e.category || 'Lainnya'));
    return ['Semua', ...Array.from(categories)];
  }, [dataList]);

  const filteredList = useMemo(() => {
    return dataList.filter(item => {
      const name = item.title || item.name || '';
      const location = item.location || '';
      const searchMatch = name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          location.toLowerCase().includes(searchQuery.toLowerCase());
      
      const category = item.category || 'Lainnya';
      const tabMatch = activeTab === 'Semua' || category === activeTab;
      
      return searchMatch && tabMatch;
    });
  }, [dataList, searchQuery, activeTab]);

  return (
    <GayaHidupLayout 
      filterPanel={
        <SectionFilterGayaHidup 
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
        <SectionCardListGayaHidup 
          list={filteredList}
          activeTab={activeTab}
          searchQuery={searchQuery}
        />
      }
    />
  );
}
