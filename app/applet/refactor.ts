const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(dirPath);
  });
}

function refactorPhase1And3And4(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // Phase 1: Badge Icon Section Replacement
  // target: <div className="... w-10 h-10 ..."> with an icon or 12x12 purwa-icon-badge
  const badgeRegex = /<div\s+className="([^"]*(?:w-12 h-12|w-10 h-10|w-14 h-14)[^"]*(?:bg-[a-z]+-\d+|purwa-icon-badge)[^"]*)"\s*>/g;
  content = content.replace(badgeRegex, (match, classes) => {
     // Check if this looks like the badge we want to replace
     if(classes.includes('flex items-center justify-center') && (classes.includes('rounded') || classes.includes('shadow'))) {
         return `<div className="w-12 h-12 rounded-2xl bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">`;
     }
     return match;
  });

  // Second pass for badge replacements that might be uniquely structured
  const badgeRegex2 = /<div\s+className="w-12 h-12 rounded-[^"]*\s*bg-[^"]*\s*text-[^"]*\s*flex items-center justify-center[^"]*"(?:[^>]*)?>/g;
  content = content.replace(badgeRegex2, `<div className="w-12 h-12 rounded-2xl bg-[#5C4C3C] text-white flex items-center justify-center shadow-sm flex-shrink-0">`);

  // Target 1b: Card/Box Info Background Replacement
  const cardRegex = /className="([^"]*?(?:bg-white|bg-slate-50|bg-emerald-50\/50|bg-[a-z]+-50)[^"]*?(?:border-[^"]*?|shadow-[^"]*?)[^"]*?(?:rounded-[xl2xl]+)[^"]*?p-\d+[^"]*?)"/g;
  content = content.replace(cardRegex, (match, classes) => {
    // If it's a structural big card
    if ((classes.includes('border') || classes.includes('shadow')) && (classes.includes('p-4') || classes.includes('p-5') || classes.includes('p-6'))) {
      if(!classes.includes('max-w-')) {
         return `className="bg-[#5C4C3C]/[0.03] border border-[#5C4C3C]/10 p-5 md:p-6 rounded-2xl"`;
      }
    }
    return match;
  });

  // Tampilannya harus harmonis di:
  content = content.replace(/className="(bg-white\s+border\s+border-slate-100\s+rounded-2xl\s+p-5\s+md:p-6)"/g, `className="bg-[#5C4C3C]/[0.03] border border-[#5C4C3C]/10 p-5 md:p-6 rounded-2xl"`);
  content = content.replace(/className="(bg-blue-50\/50\s+rounded-2xl\s+p-5\s+md:p-6\s+border\s+border-blue-100)"/g, `className="bg-[#5C4C3C]/[0.03] border border-[#5C4C3C]/10 p-5 md:p-6 rounded-2xl"`);
  content = content.replace(/className="(bg-slate-50\s+rounded-2xl\s+p-5\s+md:p-6\s+border\s+border-slate-100)"/g, `className="bg-[#5C4C3C]/[0.03] border border-[#5C4C3C]/10 p-5 md:p-6 rounded-2xl"`);

  // Section card manual match
  const cardRegex2 = /className="bg-white border border-slate-100 shadow-sm rounded-2xl p-5 md:p-6"/g;
  content = content.replace(cardRegex2, `className="bg-[#5C4C3C]/[0.03] border border-[#5C4C3C]/10 p-5 md:p-6 rounded-2xl"`);

  // Target 1c: Consolidate Headings and Paragraphs
  const h3Regex = /<h3 className="(?:text-[^"]*font-[^"]*text-[^"]*[^"]*)">([^<]+)<\/h3>/g;
  content = content.replace(h3Regex, `<h3 className="text-xl md:text-2xl font-extrabold text-slate-900">$1</h3>`);

  // Eliminate duplicate icons next to headings
  // E.g. <h3 ...><Icon /> Title</h3>
  content = content.replace(/(<h3 className="text-xl md:text-2xl font-extrabold text-slate-900">)(?:<[^>]+>\s*)?([^<]+)(<\/h3>)/g, (match, m1, m2, m3) => {
     // Clean duplications if we have <Icon> we strip it
     return m1 + m2.trim() + m3;
  });

  const pRegex = /<p className="(?:text-[^"]*text-[^"]*[^"]*)">/g;
  content = content.replace(pRegex, (match) => {
    if(match.includes('text-slate-600') && !match.includes('text-[15px]')) {
        return `<p className="text-[15px] md:text-base font-medium text-slate-600">`;
    }
    return match;
  });

  // Phase 3: DetailLayout specific tweaks (Padding bottom)
  if (path.basename(filePath) === 'DetailLayout.tsx') {
    content = content.replace(/pb-\d+/g, 'pb-0');
    // Desktop layout grid ensure
    content = content.replace(/grid grid-cols-1 lg:grid-cols-2 gap-[0-9]+/g, 'grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14');
  }

  // Phase 3: Container Transition Wrapper Fixes
  content = content.replace(/cn\("w-full transition-opacity duration-300"([^)]*)\)/g, 'cn("w-full transition-opacity duration-300 px-5 md:px-0"$1)');
  
  // Clean up any double `px-5 md:px-0`
  content = content.replace(/px-5 md:px-0 px-5 md:px-0/g, 'px-5 md:px-0');

  // Fix outer padding in detail wrapper
  content = content.replace(/className="w-full flex-col flex px-5 sm:px-4 md:px-0 pt-4/g, 'className="w-full flex-col flex px-0 md:px-0 pt-4');

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
  }
}

// Ensure framer motion usage
function refactorMotion(filePath) {
   let content = fs.readFileSync(filePath, 'utf8');
   let original = content;

   if(content.includes('<ul>') || content.includes('<div className="space-y') || content.includes('<div className="grid')) {
     if(!content.includes("from 'motion/react'")) {
       content = `import { motion } from 'motion/react';\n` + content;
     }

     // Replace ul with motion.ul
     // or list wrappers with motion.div
     // We will target straightforward lists
     content = content.replace(/<ul className="space-y-([^"]*)">/g, `<motion.ul initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="space-y-$1">`);
   }

   if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
  }
}

function rewriteHero(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // We write a universal hero implementation
  // It takes the first prop passed normally
  const propMatch = content.match(/function\s+[A-Za-z0-9]+\s*\(\{\s*(\w+)/);
  if (!propMatch) return;
  const propName = propMatch[1]; // wisata, kuliner, penginapan, event, budaya...
  
  const heroCode = `import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { cn } from '../../../lib/utils';

interface Props {
  ${propName}: any;
}

export default function SectionHeroUnified({ ${propName} }: Props) {
  const item = ${propName} || {};
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const baseImage = item.image || item.poster || item.banner || 'https://images.unsplash.com/photo-1505159940484-eb2b9f2588e2?q=80&w=800&auto=format&fit=crop';
  let images = [];
  if (item.gallery && item.gallery.length > 0) {
    images = item.gallery;
  } else if (item.images && item.images.length > 0) {
    images = item.images;
  } else {
    // Generate derived for preview if none
    images = [baseImage, baseImage, baseImage];
  }

  const displayImage = images[activeImageIdx] || baseImage;

  const getYoutubeEmbedUrl = (url: string) => {
    if (!url) return '';
    let videoId = '';
    if (url.includes('youtube.com/watch?v=')) {
      videoId = url.split('v=')[1].split('&')[0];
    } else if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1].split('?')[0];
    }
    return videoId ? \`https://www.youtube.com/embed/\${videoId}?autoplay=1\` : url;
  };

  const isDirectVideo = item.video ? item.video.match(/\\.(mp4|webm|ogg)$/i) : false;

  return (
    <div className="relative w-full flex flex-col items-center">
      {/* FULL BLEED ON MOBILE: px-0, aspect-square */}
      <div className="relative w-full max-w-full sm:max-w-[550px] aspect-square sm:rounded-[2.5rem] bg-slate-100 shadow-sm sm:shadow-[0_10px_40px_rgb(0,0,0,0.08)] sm:border border-slate-200/50 group overflow-hidden">
        
        <motion.div 
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="w-full h-full relative"
        >
          {isPlaying && item.video ? (
            isDirectVideo ? (
              <video 
                src={item.video} 
                className="w-full h-full object-cover" 
                controls 
                autoPlay 
                playsInline 
              />
            ) : (
              <div className="w-full h-full relative z-10 pointer-events-auto bg-black flex items-center justify-center">
                <iframe
                  src={getYoutubeEmbedUrl(item.video)}
                  className="w-full h-full object-cover border-none"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            )
          ) : (
            <>
              <img 
                src={displayImage} 
                alt={item.title || item.name || "Hero"} 
                className={cn("w-full h-full object-cover transition-transform duration-700", !isPlaying && "group-hover:scale-105")}
              />
              {item.video && activeImageIdx === 0 && (
                <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/10 group-hover:bg-black/20 transition-all duration-300">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setIsPlaying(true); }}
                    className="w-16 h-16 sm:w-20 sm:h-20 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-[#5C4C3C]/80 transition-all hover:scale-110 shadow-lg border border-white/40 group/play"
                  >
                    <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white ml-2 drop-shadow-md group-hover/play:text-white transition-colors" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </button>
                </div>
              )}
            </>
          )}
        </motion.div>

        {/* Gradient Overlay for thumbnails only */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent pointer-events-none mix-blend-multiply sm:rounded-b-[2.5rem] z-20"></div>
        
        {/* Thumbnails Mini Galeri (Clean, Artistic) */}
        {images.length > 1 && (
          <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2.5 sm:gap-3 px-5 overflow-x-auto hide-scrollbar z-40 pointer-events-auto">
            {images.map((img: string, idx: number) => (
              <div 
                key={idx} 
                onClick={(e) => { 
                  e.stopPropagation(); 
                  setActiveImageIdx(idx); 
                  if (idx === 0) setIsPlaying(!!item.video && isPlaying); 
                  else setIsPlaying(false); 
                }} 
                className={cn(
                  "relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 object-cover",
                  activeImageIdx === idx ? "border-2 border-[#5C4C3C] ring-2 ring-[#5C4C3C]/50 scale-105" : "border-2 border-transparent hover:border-[#5C4C3C] hover:scale-105"
                )}
              >
                <img src={img} alt={\`Thumb \${idx}\`} className="w-full h-full object-cover" />
                {item.video && idx === 0 && (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center pointer-events-none">
                    <Play size={16} className="fill-white text-white drop-shadow-md opacity-90" />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
`;

  // Always replace if it is a hero section
  if (path.basename(filePath).match(/SectionHero.*|SectionHeader(?:Image|Foto|Toko).*|SectionPosterHero|SectionGaleriProduk.*\.tsx/)) {
     // Save unified
     fs.writeFileSync(filePath, heroCode, 'utf8');
     console.log('Replaced Hero:', filePath);
  }
}

// 1. Process all details pages
const pagesDir = path.join(__dirname, 'src', 'pages');
if (fs.existsSync(pagesDir)) {
  const ecosystems = fs.readdirSync(pagesDir);
  ecosystems.forEach(eco => {
     // Check detail and produk/detail etc
     walkDir(path.join(pagesDir, eco), (filePath) => {
        if (!filePath.endsWith('.tsx')) return;
        
        // Ensure we only touch detail sections
        if (filePath.includes('/detail/') || filePath.includes('\\detail\\')) {
           refactorPhase1And3And4(filePath);
           refactorMotion(filePath);
           rewriteHero(filePath);
        }
     });
  });
}

console.log('Refactoring script completed.');
