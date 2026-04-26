import React from 'react';

interface ProdukLayoutProps {
  filterPanel: React.ReactNode;
  cardList: React.ReactNode;
}

export default function ProdukLayout({ filterPanel, cardList }: ProdukLayoutProps) {
  return (
    <div className="flex flex-col h-full bg-slate-50 min-h-screen">
      {filterPanel}
      <div className="flex-1 w-full max-w-7xl mx-auto">
        {cardList}
      </div>
    </div>
  );
}
