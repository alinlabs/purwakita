import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../../../lib/utils';

interface DetailProdukLayoutProps {
  header: React.ReactNode;
  content: React.ReactNode; // this will hold the top-left content (gallery)
  sidebar: React.ReactNode; // this will hold the top-right content (voucher, etc)
  tabs?: React.ReactNode;   // full width tabs
  bottomContent?: React.ReactNode; // content under tabs (restricted to left area)
  footerContent?: React.ReactNode;
  activeTab?: string;
}

const childVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
     opacity: 1, 
     y: 0, 
     transition: { 
        duration: 0.5
     } 
  }
};

export default function DetailProdukLayout({ header, content, sidebar, footerContent, activeTab = 'deskripsi', tabs, bottomContent }: DetailProdukLayoutProps) {
  return (
    <div className="min-h-screen bg-[#FAFAFA] pb-0 pt-0 md:pt-24 overflow-x-hidden selection:bg-[#5C4C3C] selection:text-white relative">
      
      {/* Premium Produce Aesthetic Background */}
      <div className="absolute top-0 inset-x-0 h-[60vh] bg-gradient-to-b from-[#F2F0EB]/60 via-[#FAFAFA] to-transparent pointer-events-none -z-10"></div>
      <div className="absolute top-[-5%] right-[-5%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-[#5C4C3C]/[0.02] rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute top-[10%] left-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-[#D4A373]/[0.03] rounded-full blur-[100px] pointer-events-none -z-10"></div>

      {/* Noise overlay for texture */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none mix-blend-overlay z-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

      {header && (
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-7xl mx-auto px-0 md:px-8 pt-0 md:pt-6 flex justify-center relative z-10"
        >
          {header}
        </motion.div>
      )}

      <motion.div 
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
        }}
        className="max-w-7xl mx-auto px-0 md:px-8 py-0 pt-0 md:pt-8 flex flex-col gap-0 md:gap-14 relative z-10"
      >
        <div className="flex flex-col lg:flex-row gap-0 lg:gap-10 xl:gap-12 justify-between">
          <div className="w-full lg:w-[46%] xl:w-[48%] flex flex-col gap-0 md:gap-8 h-full flex-shrink-0 min-w-0">
            {React.Children.map(content, (child) => (
               <motion.div variants={childVariants} className="will-change-transform">
                  {child}
               </motion.div>
            ))}

            {/* TABS ON MOBILE */}
            <div className="block lg:hidden w-full mt-4">
               {tabs}
            </div>
          </div>

          <div className="relative h-full transition-all duration-300 w-full lg:flex-1 hidden lg:flex flex-col gap-8 md:gap-10 xl:gap-12 min-w-0 z-10">
             <motion.div 
                variants={childVariants} 
                className="flex flex-col gap-8 md:gap-10 xl:gap-12 will-change-transform h-full w-full"
             >
                {sidebar}
             </motion.div>
          </div>
        </div>
      </motion.div>

      {/* TABS ON DESKTOP */}
      {tabs && (
         <motion.div 
           initial={{ opacity: 0, y: 15 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5, delay: 0.2 }}
           className="hidden lg:block w-full relative max-w-7xl mx-auto px-4 md:px-8 z-10 mt-8 lg:mt-12"
         >
            {tabs}
         </motion.div>
      )}

      <motion.div 
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.3 } }
        }}
        className="max-w-7xl mx-auto px-4 md:px-8 py-0 pb-12 flex flex-col w-full relative z-10"
      >
        {bottomContent && (
           <div className={cn("w-full px-0")}>
             <motion.div variants={childVariants} className="will-change-transform w-full">
               {bottomContent}
             </motion.div>
           </div>
        )}
        
        {footerContent && (
           <motion.div variants={childVariants} className="w-full mt-4 md:mt-8 will-change-transform">
              {footerContent}
           </motion.div>
        )}
      </motion.div>
    </div>
  );
}
