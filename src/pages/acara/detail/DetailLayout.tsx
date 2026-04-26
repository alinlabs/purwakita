import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../../lib/utils';

interface DetailLayoutProps {
  header?: React.ReactNode;
  content: React.ReactNode;
  sidebar: React.ReactNode;
  tabs?: React.ReactNode;
  bottomContent?: React.ReactNode;
  footerContent?: React.ReactNode;
}

const variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    }
  }
};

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

export default function DetailLayout({ header, content, sidebar, tabs, bottomContent, footerContent }: DetailLayoutProps) {
  return (
    <div className="min-h-screen bg-[#FAFAFA] pb-0 pt-0 md:pt-[72px] overflow-x-hidden selection:bg-[#5C4C3C] selection:text-white relative font-sans">
      
      {/* Premium Event Aesthetic Background */}
      <div className="absolute top-0 inset-x-0 h-[60vh] bg-gradient-to-b from-[#F2F0EB]/80 via-[#FAFAFA] to-transparent pointer-events-none -z-10"></div>
      <div className="absolute top-[-10%] right-[-5%] w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] bg-[#D4A373]/[0.05] rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute top-[5%] left-[-10%] w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] bg-[#5C4C3C]/[0.03] rounded-full blur-[120px] pointer-events-none -z-10"></div>

      {/* Noise overlay for texture */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none mix-blend-overlay z-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

      {header && (
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full flex justify-center pt-0 md:pt-0 relative z-10"
        >
          {header}
        </motion.div>
      )}

      <motion.div 
        variants={variants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-0 md:px-8 py-0 pt-0 flex flex-col gap-0 md:gap-14 relative z-10"
      >
        <div className="flex flex-col lg:flex-row gap-0 lg:gap-10 xl:gap-12 justify-between">
          
          <div className={cn("w-full h-full flex-col gap-0 md:gap-8 flex-shrink-0 flex min-w-0", sidebar ? "lg:w-[46%] xl:w-[48%]" : "w-full")}>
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

          {sidebar && (
            <div className="relative h-full transition-all duration-300 w-full lg:flex-1 hidden lg:flex flex-col gap-8 md:gap-10 xl:gap-12 min-w-0 z-10">
               <motion.div 
                  variants={childVariants} 
                  className="flex flex-col gap-8 md:gap-10 xl:gap-12 will-change-transform h-full w-full"
               >
                  {sidebar}
               </motion.div>
            </div>
          )}
          
        </div>
      </motion.div>
        
      {tabs && (
         <motion.div 
           initial={{ opacity: 0, y: 15 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5, delay: 0.2 }}
           className="hidden lg:block w-full relative max-w-7xl mx-auto px-4 md:px-8 z-10"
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
           <motion.div variants={childVariants} className="w-full mt-6 md:mt-12 will-change-transform">
              {footerContent}
           </motion.div>
        )}
      </motion.div>
    </div>
  );
}
