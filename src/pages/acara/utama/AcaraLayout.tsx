import React from 'react';

interface AcaraLayoutProps {
  filterPanel: React.ReactNode;
  cardList: React.ReactNode;
}

export default function AcaraLayout({ filterPanel, cardList }: AcaraLayoutProps) {
  return (
    <div className="flex flex-col h-full bg-slate-50 min-h-screen">
      {filterPanel}
      <div className="flex-1 w-full max-w-7xl mx-auto">
        {cardList}
      </div>
    </div>
  );
}
