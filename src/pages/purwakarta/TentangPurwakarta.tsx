import { motion } from 'motion/react';
import { Building2, Info, Navigation, Users, MapPin, History } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useTheme } from '../../contexts/ThemeContext';

export default function TentangPurwakarta() {
  const { theme } = useTheme();
  
  return (
    <div className="flex flex-col h-full bg-slate-50 pb-8 min-h-screen">
      <div className="relative w-full h-[260px] md:h-[40vh] md:min-h-[400px] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1596404840893-de3550af0c40?q=80&w=1200&auto=format&fit=crop" 
          alt="Kota Purwakarta" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute inset-x-0 bottom-0 p-5 md:p-8 max-w-7xl mx-auto w-full z-10 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-block px-2.5 py-1 bg-white/20 backdrop-blur-sm rounded-full text-[10px] md:text-xs font-bold mb-2 md:mb-3 uppercase tracking-wide">
              Seputar Kota
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-1.5 md:mb-2 text-white">Purwakarta</h1>
            <p className="text-white/90 text-sm md:text-xl max-w-2xl font-medium">Kota dengan sejarah panjang, alam yang asri, dan warisan budaya yang kuat.</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 mt-6 md:mt-8 space-y-8 md:space-y-12">
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex items-center gap-2.5 md:gap-3 mb-3 md:mb-4">
            <div className={cn("p-2 md:p-2.5 rounded-lg md:rounded-xl text-white", theme === 'purwakarta' ? "bg-[#5C4D42]" : "bg-purwa-green")}>
              <History className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <h2 className="text-lg md:text-2xl font-bold text-slate-900">Sejarah Singkat</h2>
          </div>
          <div className="prose prose-slate bg-white p-4 md:p-6 rounded-xl md:rounded-2xl border border-slate-100 text-slate-700 leading-relaxed shadow-sm max-w-none text-xs md:text-base">
            <p className="mb-3 md:mb-4">
              Purwakarta memiliki sejarah yang erat dengan perjuangan panjang masyarakat Jawa Barat. Sejak era penjajahan Belanda, kota ini dibangun sebagai salah satu pusat pertahanan (benteng) karena dikelilingi topografi perbukitan dan alam yang sulit ditembus. Selain itu, terdapat Waduk Jatiluhur yang merupakan bendungan terbesar di Indonesia, dibangun sejak era presiden pertama RI.
            </p>
            <p>
              Dengan kekayaan sejarah budaya seperti kerajinan gerabah di Plered dan Sate Maranggi yang tersohor, kota ini kini dikenal tidak hanya sebagai kawasan industri melainkan destinasi wisata alam dan budaya di Jawa Barat.
            </p>
          </div>
        </motion.section>

        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex items-center gap-2.5 md:gap-3 mb-3 md:mb-4">
            <div className={cn("p-2 md:p-2.5 rounded-lg md:rounded-xl text-white", theme === 'purwakarta' ? "bg-[#5C4D42]" : "bg-purwa-blue")}>
              <Info className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <h2 className="text-lg md:text-2xl font-bold text-slate-900">Data dan Fakta</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            {[
              { icon: MapPin, title: "Luas Wilayah", value: "971,72 km²" },
              { icon: Users, title: "Total Populasi", value: "± 1.000.000 Jiwa" },
              { icon: Building2, title: "Jumlah Kecamatan", value: "17 Kecamatan" },
              { icon: Navigation, title: "Letak Geografis", value: "Di antara Jakarta dan Bandung" },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-3 md:gap-4 p-4 md:p-5 rounded-xl md:rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow items-center">
                <div className="w-10 h-10 md:w-12 md:h-12 shrink-0 bg-slate-100 rounded-full flex items-center justify-center text-slate-600">
                  <item.icon className="w-4 h-4 md:w-6 md:h-6" />
                </div>
                <div>
                  <h4 className="text-xs md:text-sm font-bold text-slate-500 mb-0.5 md:mb-1">{item.title}</h4>
                  <p className="text-sm md:text-lg font-bold text-slate-900 leading-none md:leading-tight">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
