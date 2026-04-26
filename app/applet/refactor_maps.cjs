const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  if(!fs.existsSync(dir)) return;
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(dirPath);
  });
}

function processMapFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // get the prop name: e.g. function SectionLokasi({ wisata }: SectionLokasiProps)
  const propMatch = content.match(/function\s+[A-Za-z0-9]+\s*\(\{\s*(\w+)/);
  if (!propMatch) return;
  const propName = propMatch[1];
  
  const componentNameMatch = content.match(/export default function ([A-Za-z0-9]+)/);
  if (!componentNameMatch) return;
  const componentName = componentNameMatch[1];

  let MapIcon = 'MapPin';
  if(componentName === 'SectionInfoToko') MapIcon = 'MapPin';
  
  const mapCode = `import React from 'react';
import { MapPin } from 'lucide-react';

interface ${componentName}Props {
  ${propName}: any;
}

export default function ${componentName}({ ${propName} }: ${componentName}Props) {
  const item = ${propName} || {};
  if (!item.mapUrl && !item.mapEmbedUrl && !item.location) return null;

  let finalUrl = item.mapUrl || item.mapEmbedUrl || '';
  if (!finalUrl) {
    finalUrl = \`https://maps.google.com/maps?q=\${encodeURIComponent((item.title || item.name || 'Lokasi') + ' Purwakarta')}&t=&z=15&ie=UTF8&iwloc=&output=embed\`;
  } else if (finalUrl.startsWith('http') && !finalUrl.includes('output=embed')) {
      finalUrl += finalUrl.includes('?') ? '&output=embed' : '?output=embed';
  }

  return (
    <div className="relative group transition-all duration-500 w-full mb-6 lg:mb-12">
      <div className="flex items-center gap-4 mb-6">
         <div className="w-12 h-12 rounded-2xl bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">
            <MapPin size={24} />
         </div>
         <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">Lokasi Peta</h3>
      </div>

      <div className="w-full h-[250px] md:h-[300px] lg:h-[350px] mt-4 rounded-2xl overflow-hidden border border-[#5C4C3C]/10 shadow-sm relative bg-slate-100">
        <iframe 
           src={finalUrl} 
           className="absolute top-0 left-0 w-full h-full border-0" 
           allowFullScreen 
           loading="lazy" 
           referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}
`;

  fs.writeFileSync(filePath, mapCode, 'utf8');
  console.log('Refactored Maps:', filePath);
}

const mapFiles = [
  'src/pages/acara/detail/SectionLokasi.tsx',
  'src/pages/budaya/detail/SectionLokasi.tsx',
  'src/pages/gayahidup/detail/SectionLokasiPeta.tsx',
  'src/pages/kuliner/detail/SectionLokasi.tsx',
  'src/pages/penginapan/detail/SectionLokasiPeta.tsx',
  'src/pages/wisata/detail/SectionLokasi.tsx',
  'src/pages/marketplace/toko/detail/SectionInfoToko.tsx'
];

mapFiles.forEach(f => {
   const absPath = path.join(__dirname, f);
   if(fs.existsSync(absPath)) {
      processMapFile(absPath);
   }
});

