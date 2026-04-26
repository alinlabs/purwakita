import { Bell, Calendar, Tag, Info } from 'lucide-react';

export default function Notifications() {
  const notifications = [
    {
      id: 1,
      title: 'Promo Spesial Sate Maranggi',
      message: 'Dapatkan diskon 20% untuk pembelian Sate Maranggi Haji Yetty hari ini!',
      time: '2 jam yang lalu',
      icon: Tag,
      color: 'bg-orange-100 text-orange-600',
      unread: true
    },
    {
      id: 2,
      title: 'Festival Budaya Purwakarta',
      message: 'Jangan lewatkan Festival Budaya Purwakarta akhir pekan ini di Taman Air Mancur Sri Baduga.',
      time: '1 hari yang lalu',
      icon: Calendar,
      color: 'bg-purple-100 text-purple-600',
      unread: true
    },
    {
      id: 3,
      title: 'Pembaruan Sistem',
      message: 'Aplikasi PURWAKITA telah diperbarui dengan fitur-fitur baru yang menarik.',
      time: '3 hari yang lalu',
      icon: Info,
      color: 'bg-blue-100 text-blue-600',
      unread: false
    }
  ];

  return (
    <div className="flex flex-col h-full bg-slate-50 p-4 md:p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Notifikasi</h2>
          <p className="text-slate-500 text-sm mt-1">Pembaruan dan info terbaru</p>
        </div>
        <button className="text-sm text-purwa-green font-medium hover:underline">
          Tandai semua dibaca
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden max-w-3xl">
        {notifications.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {notifications.map((notif) => (
              <div 
                key={notif.id} 
                className={`p-4 md:p-5 flex gap-4 hover:bg-slate-50 transition-colors cursor-pointer ${notif.unread ? 'bg-slate-50/50' : ''}`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${notif.color}`}>
                  <notif.icon size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className={`text-sm md:text-base font-medium ${notif.unread ? 'text-slate-900 font-bold' : 'text-slate-700'}`}>
                      {notif.title}
                    </h4>
                    <span className="text-xs text-slate-400 whitespace-nowrap ml-2">{notif.time}</span>
                  </div>
                  <p className="text-sm text-slate-600 line-clamp-2">{notif.message}</p>
                </div>
                {notif.unread && (
                  <div className="w-2.5 h-2.5 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-4">
              <Bell size={32} />
            </div>
            <h3 className="text-lg font-bold text-slate-700 mb-2">Belum ada notifikasi</h3>
            <p className="text-slate-500 text-center text-sm">
              Anda akan melihat pemberitahuan di sini.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
