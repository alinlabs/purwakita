import { ArrowLeft, CreditCard, Plus, Verified, Wallet } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PaymentMethods() {
  const navigate = useNavigate();

  const methods = [
    {
      id: 1,
      type: "E-Wallet",
      name: "GoPay",
      number: "0812-****-7890",
      isPrimary: true,
      icon: Wallet,
      color: "text-blue-500 bg-blue-50"
    },
    {
      id: 2,
      type: "Transfer Bank",
      name: "BCA Virtual Account",
      number: "1234 **** **** 5678",
      isPrimary: false,
      icon: CreditCard,
      color: "text-blue-700 bg-blue-100"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 w-full pt-4 pb-20 md:pt-10">
      <div className="flex items-center p-4 bg-white shadow-sm border-b border-slate-100 sticky top-0 z-10 md:hidden">
        <button onClick={() => navigate(-1)} className="p-2 mr-2 rounded-full hover:bg-slate-100">
          <ArrowLeft size={20} className="text-slate-700" />
        </button>
        <h1 className="font-bold text-lg text-slate-800">Metode Pembayaran</h1>
      </div>

      <div className="max-w-3xl mx-auto w-full p-4 md:p-8 flex flex-col gap-4">
        <div className="hidden md:flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-slate-200 bg-white shadow-sm border border-slate-100">
              <ArrowLeft size={20} className="text-slate-700" />
            </button>
            <h1 className="text-2xl font-bold text-slate-800">Metode Pembayaran</h1>
          </div>
        </div>

        {methods.map((method) => (
          <div key={method.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between cursor-pointer hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${method.color}`}>
                <method.icon size={24} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-800 text-sm">{method.name}</h3>
                  {method.isPrimary && <Verified size={14} className="text-purwa-green" />}
                </div>
                <p className="text-slate-500 text-xs mt-0.5">{method.type} • {method.number}</p>
              </div>
            </div>
            {method.isPrimary && (
               <span className="bg-emerald-100 text-emerald-700 text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-sm md:mr-2">
                 Utama
               </span>
            )}
            {!method.isPrimary && (
              <button className="text-xs font-semibold text-purwa-green hover:underline">Jadikan Utama</button>
            )}
          </div>
        ))}

        <button className="mt-4 w-full py-4 border-2 border-dashed border-slate-300 text-slate-600 font-semibold rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-100 hover:border-slate-400 hover:text-slate-700 transition-colors">
          <Plus size={18} /> Tambah Metode Pembayaran
        </button>
      </div>
    </div>
  );
}
