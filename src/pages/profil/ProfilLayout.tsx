import React from 'react';

interface ProfilLayoutProps {
  header: React.ReactNode;
  activeTabContent: React.ReactNode;
}

export default function ProfilLayout({ header, activeTabContent }: ProfilLayoutProps) {
  return (
    <div className="flex flex-col h-full cursor-default bg-slate-50 pb-24 md:pb-8 min-h-screen">
      {header}
      <div className="p-4 md:p-8 flex flex-col gap-6 md:max-w-3xl md:mx-auto w-full">
        {activeTabContent}
      </div>
    </div>
  );
}
