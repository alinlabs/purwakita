import React from 'react';
import { Database, FileText, Users, Eye, TrendingUp, Activity, Smartphone, Monitor, Globe, Mail } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const visitsData = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 },
  { name: 'Jun', value: 7200 },
  { name: 'Jul', value: 8500 },
];

const deviceData = [
  { name: 'Mobile', value: 65, color: '#3b82f6' },
  { name: 'Desktop', value: 30, color: '#10b981' },
  { name: 'Tablet', value: 5, color: '#f59e0b' },
];

const recentActivity = [
  { id: 1, text: 'Admin memperbarui banner "Promo Akhir Tahun"', time: '10 menit yang lalu' },
  { id: 2, text: '23 pengguna baru mendaftar hari ini', time: '1 jam yang lalu' },
  { id: 3, text: 'Data rekreasi "Waduk Jatiluhur" berhasil diubah', time: '3 jam yang lalu' },
  { id: 4, text: 'Sistem berhasil melakukan backup database otomatis', time: '5 jam yang lalu' },
  { id: 5, text: '1 ulasan baru pada kategori "Penginapan"', time: 'Kemarin' },
];

export default function AdminDashboard() {
  return (
    <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard Intelligence</h1>
          <p className="text-slate-500 mt-1">Ringkasan performa sistem dan metrik data Purwakita.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl font-medium shadow-sm hover:bg-slate-50 transition-all">
            <Mail size={16} /> Laporan
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl font-medium shadow-md shadow-slate-900/10 hover:bg-slate-800 transition-all">
            <Activity size={16} /> Live Metrik
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {[
          { label: 'Total Entitas Data', value: '342', increase: '+12% dari bulan lalu', icon: Database, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-100' },
          { label: 'Artikel & Post', value: '48', increase: '+4% dari bulan lalu', icon: FileText, color: 'text-purwa-green', bg: 'bg-emerald-50', border: 'border-emerald-100' },
          { label: 'Pengguna Aktif', value: '1,204', increase: '+24% dari bulan lalu', icon: Users, color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100' },
          { label: 'Total Kunjungan', value: '45.2K', increase: '+18% dari bulan lalu', icon: Eye, color: 'text-purple-500', bg: 'bg-purple-50', border: 'border-purple-100' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-soft relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} border ${stat.border}`}>
                <stat.icon size={22} strokeWidth={2.5} />
              </div>
              <span className="flex items-center text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                <TrendingUp size={12} className="mr-1" /> Naik
              </span>
            </div>
            <div>
              <h3 className="text-3xl font-black text-slate-800 tracking-tight">{stat.value}</h3>
              <p className="text-sm text-slate-500 font-medium mt-1">{stat.label}</p>
            </div>
            <div className="absolute -right-6 -bottom-6 opacity-[0.03] transform group-hover:scale-110 transition-transform duration-500">
              <stat.icon size={120} />
            </div>
          </div>
        ))}
      </div>

      {/* Charts Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-soft">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-lg font-bold text-slate-800">Tren Pengunjung</h2>
              <p className="text-sm text-slate-500">Statistik pengunjung aktif 6 bulan terakhir</p>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={visitsData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 13}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 13}} dx={-10} />
                <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="4 4" />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  cursor={{stroke: '#10b981', strokeWidth: 2, strokeDasharray: '4 4'}}
                />
                <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorVisits)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft flex flex-col">
          <h2 className="text-lg font-bold text-slate-800 mb-2">Sebaran Perangkat</h2>
          <p className="text-sm text-slate-500 mb-6">Sumber akses pengunjung platform.</p>
          
          <div className="flex-1 flex flex-col justify-center">
            <div className="h-48 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deviceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {deviceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <Globe size={24} className="text-slate-400 mb-1" />
                <span className="font-bold text-xl text-slate-800">100%</span>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-2 mt-6">
              {deviceData.map((d, i) => (
                <div key={i} className="text-center">
                  <div className="flex justify-center mb-1">
                    {d.name === 'Mobile' ? <Smartphone size={16} color={d.color} /> : d.name === 'Desktop' ? <Monitor size={16} color={d.color} /> : <Activity size={16} color={d.color} />}
                  </div>
                  <p className="text-xl font-bold text-slate-800">{d.value}%</p>
                  <p className="text-xs text-slate-500">{d.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft">
        <h2 className="text-lg font-bold text-slate-800 mb-6">Aktivitas Sistem Terbaru</h2>
        <div className="space-y-6">
          {recentActivity.map((activity, index) => (
            <div key={activity.id} className="flex gap-4 relative">
              {index !== recentActivity.length - 1 && (
                <div className="absolute top-8 left-3 w-px h-full bg-slate-200 -ml-px"></div>
              )}
              <div className="relative z-10 w-6 h-6 rounded-full bg-slate-100 border-[3px] border-white shadow-sm flex items-center justify-center shrink-0">
                <div className="w-2.5 h-2.5 rounded-full bg-purwa-green"></div>
              </div>
              <div className="-mt-1.5 pb-2">
                <p className="font-medium text-slate-700">{activity.text}</p>
                <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
