import React, { useState, useEffect, useMemo } from 'react';
import { fetchEvent } from '../../../data/api';
import AcaraLayout from './AcaraLayout';
import SectionFilterPanel from './SectionFilterPanel';
import SectionCardList from './SectionCardList';

export default function AcaraContainer() {
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Semua');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchEvent().then((data) => setUpcomingEvents(data || []));
  }, []);

  const tabs = useMemo(() => {
    const categories = new Set(upcomingEvents.map(e => e.category || 'Event'));
    return ['Semua', ...Array.from(categories)];
  }, [upcomingEvents]);

  const filteredEvents = useMemo(() => {
    return upcomingEvents.filter(event => {
      const titleMatch = event.title?.toLowerCase().includes(searchQuery.toLowerCase());
      const locationMatch = event.location?.toLowerCase().includes(searchQuery.toLowerCase());
      const searchMatch = titleMatch || locationMatch;
      
      const category = event.category || 'Event';
      const tabMatch = activeTab === 'Semua' || category === activeTab;
      
      return searchMatch && tabMatch;
    });
  }, [upcomingEvents, searchQuery, activeTab]);

  return (
    <AcaraLayout 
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
          events={filteredEvents}
          activeTab={activeTab}
          searchQuery={searchQuery}
        />
      }
    />
  );
}
