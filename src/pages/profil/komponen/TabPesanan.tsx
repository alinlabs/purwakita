import { Package, Clock } from 'lucide-react';

interface Order {
  id: string;
  status: string;
  title: string;
  date: string;
  total: string;
  icon: any;
}

interface OrdersTabProps {
  orders: Order[];
  navigate: (path: string) => void;
}

export function TabPesanan({ orders, navigate }: OrdersTabProps) {
  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
       <div className="flex justify-between items-center mb-2 px-1">
        <h4 className="font-bold text-slate-800">Pesanan Aktif</h4>
        <button onClick={() => navigate('/profile/orders')} className="text-sm font-bold text-purwa-green hover:text-purwa-green-dark cursor-pointer">
          Lihat Semua Riwayat
        </button>
      </div>
      {orders.map((ord, idx) => (
        <div key={idx} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex justify-between items-start mb-3 border-b border-slate-100 pb-3">
             <div className="flex items-center gap-2">
                <ord.icon size={16} className="text-slate-400" />
                <span className="text-xs font-medium text-slate-500">{ord.id}</span>
             </div>
             {ord.status === 'Process' ? (
               <span className="text-[10px] bg-blue-50 text-blue-600 font-bold px-2 py-1 rounded-md uppercase tracking-wider">Diproses</span>
             ) : (
               <span className="text-[10px] bg-amber-50 text-amber-600 font-bold px-2 py-1 rounded-md uppercase tracking-wider">Menunggu Pembayaran</span>
             )}
          </div>
          <div>
             <p className="font-bold text-slate-800 mb-1">{ord.title}</p>
             <div className="flex justify-between items-center mt-3">
               <span className="text-sm text-slate-500 flex items-center gap-1"><Clock size={14} /> {ord.date}</span>
               <span className="text-sm font-bold text-purwa-green">{ord.total}</span>
             </div>
          </div>
        </div>
      ))}
    </div>
  );
}
