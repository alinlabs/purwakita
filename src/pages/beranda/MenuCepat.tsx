import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import type { ElementType } from 'react';

interface QuickMenuProps {
  categories: any[];
}

export function MenuCepat({ categories }: QuickMenuProps) {
  return (
    <section className="px-4 md:px-8">
      <div className="grid grid-cols-4 md:grid-cols-8 gap-y-4 gap-x-2 md:gap-6">
        {categories.map((cat, i) => {
          const Icon = Icons[cat.icon as keyof typeof Icons] as ElementType;
          return (
            <Link to={(cat as any).path || '/wisata'} key={cat.id}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4, ease: "easeOut" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center gap-2 cursor-pointer group"
              >
                <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center ${cat.color} transition-all duration-300 group-hover:shadow-md shadow-sm`}>
                  {Icon && <Icon size={24} className="md:w-7 md:h-7" />}
                </div>
                <span className="text-[11px] md:text-sm font-medium text-slate-700 text-center group-hover:text-purwa-green transition-colors">{cat.name}</span>
              </motion.div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
