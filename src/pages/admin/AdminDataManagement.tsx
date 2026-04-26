import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Plus, Search, Edit2, Trash2, X, Save, RefreshCw, MoreVertical, FileText, Database } from 'lucide-react';
import { useParams, Navigate } from 'react-router-dom';
import { useAdminHeaderStore } from '../../hooks/useAdminHeader';
import * as api from '../../data/api';
import { KontakInput } from './components/KontakInput';
import { GambarInput } from './components/GambarInput';
import { LokasiInput } from './components/LokasiInput';
import { FasilitasInput } from './components/FasilitasInput';
import { TestimoniInput } from './components/TestimoniInput';
import { StringListInput } from './components/StringListInput';
import { VoucherInput } from './components/VoucherInput';
import { KeyValueInput } from './components/KeyValueInput';
import { PriceInput } from './components/PriceInput';
import { MenuInput } from './components/MenuInput';
import { KamarInput } from './components/KamarInput';
import { TiketInput } from './components/TiketInput';
import { PengisiAcaraInput } from './components/PengisiAcaraInput';
import { JadwalAcaraInput } from './components/JadwalAcaraInput';
import { TokohInput } from './components/TokohInput';
import { KegiatanInput } from './components/KegiatanInput';
import { VarianInput } from './components/VarianInput';
import { GaransiInput } from './components/GaransiInput';
import { LayananPengirimanInput } from './components/LayananPengirimanInput';
import { DimensiInput } from './components/DimensiInput';
import { TokoOnlineInput } from './components/TokoOnlineInput';
import { MetodePembayaranInput } from './components/MetodePembayaranInput';

// Fallback interface, generic structure
interface EntityData {
  [key: string]: any;
}

const MobileHeaderActions = ({ children }: { children: React.ReactNode }) => {
  const [target, setTarget] = useState<Element | null>(null);
  
  useEffect(() => {
    const el = document.getElementById('mobile-header-actions');
    if (el) setTarget(el);
    else {
        const timer = setTimeout(() => {
            const el2 = document.getElementById('mobile-header-actions');
            if (el2) setTarget(el2);
        }, 100);
        return () => clearTimeout(timer);
    }
  }, []);

  if (!target) return null;
  return createPortal(children, target);
};

const extractAllSqlData = (sql: string) => {
  // Regex mencari blok INSERT INTO hingga ke INSERT INTO selanjutnya atau akhir string
  const insertRegex = /INSERT\s+INTO\s+[a-zA-Z_"']+\s*\(([^)]+)\)\s*VALUES([\s\S]*?)(?=INSERT\s+INTO|$)/gi;
  let match;
  const results: any[] = [];
  
  while ((match = insertRegex.exec(sql)) !== null) {
    const keys = match[1].split(',').map((k: string) => k.trim().replace(/['"`]/g, ''));
    const valuesPart = match[2];
    
    let inString = false;
    let inTuple = false;
    let currentValue = '';
    let currentTuple: string[] = [];
    
    for (let i = 0; i < valuesPart.length; i++) {
      const char = valuesPart[i];
      if (char === "'" && (i === 0 || valuesPart[i-1] !== '\\')) {
        inString = !inString;
      }
      if (!inString) {
        if (char === '(' && !inTuple) {
          inTuple = true;
          currentTuple = [];
          currentValue = '';
        } else if (char === ')' && inTuple) {
          currentTuple.push(currentValue.trim().replace(/^'|'$/g, ''));
          const obj: any = {};
          keys.forEach((k: string, idx: number) => {
             let val: any = currentTuple[idx] !== undefined ? currentTuple[idx] : '';
             val = val.replace(/\\'/g, "'").replace(/\\n/g, '\n');
             if (val === 'NULL' || val === 'null' || val === '') val = null;
             obj[k] = val;
          });
          results.push(obj);
          inTuple = false;
        } else if (char === ',' && inTuple) {
          currentTuple.push(currentValue.trim().replace(/^'|'$/g, ''));
          currentValue = '';
        } else if (char === ';') {
          // Wait for next regex match
        } else if (inTuple) {
           currentValue += char;
        }
      } else {
        currentValue += char;
      }
    }
  }
  return results;
};

export default function AdminDataManagement() {
  const { category } = useParams<{category: string}>();
  const [data, setData] = useState<EntityData[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  
  const [viewMode, setViewMode] = useState<'list' | 'create' | 'edit' | 'view'>('list');
  const [selectedItem, setSelectedItem] = useState<EntityData | null>(null);
  const [formData, setFormData] = useState<Partial<EntityData>>({});
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [menuPosition, setMenuPosition] = useState<{top: number, right: number} | null>(null);
  
  const [inlineEdits, setInlineEdits] = useState<Record<string, any>>({});
  const [editingCell, setEditingCell] = useState<{id: string, key: string, value: any} | null>(null);

  useEffect(() => {
    const handleClickOutside = () => setActiveMenu(null);
    window.addEventListener('click', handleClickOutside);
    window.addEventListener('scroll', handleClickOutside, true); // Close on scroll for fixed menus
    return () => {
        window.removeEventListener('click', handleClickOutside);
        window.removeEventListener('scroll', handleClickOutside, true);
    };
  }, []);

  const toggleMenu = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (activeMenu === id) {
      setActiveMenu(null);
    } else {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const right = window.innerWidth - rect.right;
      setMenuPosition({ top: rect.bottom + 5, right });
      setActiveMenu(id);
    }
  };

  useEffect(() => {
    if (!category) return;
    setSearch('');
    setInlineEdits({});
    setEditingCell(null);
    loadData();
    setViewMode('list');
  }, [category]);

  const setTitle = useAdminHeaderStore(state => state.setTitle);
  useEffect(() => {
    if (viewMode === 'list') {
      setTitle(null, null);
    } else {
      const catCap = category ? category.charAt(0).toUpperCase() + category.slice(1) : '';
      setTitle(`Form ${catCap}`, 'Panel modifikasi data struktur master.');
    }
  }, [viewMode, category, setTitle]);

  const getBasePrice = () => {
    return formData['harga_promosi'] || formData['promo_price'] || formData['harga_normal'] || formData['normal_price'] || formData['harga'] || formData['price'] || 0;
  };

  const fetchAdminData = async (catName: string) => {
    try {
      // Prioritize raw SQL mapping for accurate dashboard visualization
      let sqlFile = catName;
      if (catName === 'lifestyle') sqlFile = 'gayahidup';
      if (catName === 'event') sqlFile = 'acara';
      if (catName === 'user') sqlFile = 'akun';
      
      const res = await fetch(`/sql/${sqlFile}.sql`);
      if (res.ok) {
        const text = await res.text();
        const parsed = extractAllSqlData(text);
        if (parsed.length > 0) return parsed;
      }
      
      // Secondary fallback
      const apiRes = await fetch(`https://web-app.purwakita-my-id.workers.dev/api/${catName}`);
      if (apiRes.ok) {
        const json = await apiRes.json();
        return Array.isArray(json) ? json : (json.data ? json.data : []);
      }
      return [];
    } catch(err) {
      console.warn("Semua sumber data gagal di panel admin", err);
      return [];
    }
  }

  const loadData = async () => {
    setLoading(true);
    try {
      let result: any[] = [];
      const cat = category?.toLowerCase();
      switch(cat) {
        case 'wisata': result = await fetchAdminData('wisata'); break;
        case 'kuliner': result = await fetchAdminData('kuliner'); break;
        case 'penginapan': result = await fetchAdminData('penginapan'); break;
        case 'produk': result = await fetchAdminData('produk'); break;
        case 'budaya': result = await fetchAdminData('budaya'); break;
        case 'gayahidup': result = await fetchAdminData('gayahidup'); break;
        case 'acara': result = await fetchAdminData('acara'); break;
        case 'toko': result = await fetchAdminData('toko'); break;
        case 'akun': result = await fetchAdminData('akun'); break;
        case 'banner': result = await fetchAdminData('banner'); break;
        case 'access': result = await fetchAdminData('access'); break;
        case 'komunitas': result = await fetchAdminData('komunitas'); break;
        default: result = [];
      }
      setData(result);
    } catch(err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!category) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const filteredData = data.filter(item => {
    const term = search.toLowerCase();
    const name = (item.nama || item.judul || item.nama_lengkap || item.username || item.id || '').toLowerCase();
    return name.includes(term);
  });

  const getColumns = () => {
    if (data.length === 0) return [{ key: 'id', label: 'ID Transaksi' }, { key: 'name_identifier', label: 'Nama / Judul' }, { key: 'aksi', label: 'Aksi' }];
    
    // Auto-generate columns from all keys across all data
    const allKeys = new Set<string>();
    data.forEach(item => {
      Object.keys(item).forEach(key => allKeys.add(key));
    });
    
    const columns = [];
    Array.from(allKeys).forEach(key => {
      columns.push({
        key,
        label: key.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
      });
    });

    columns.push({ key: 'aksi', label: 'Aksi' });
    return columns;
  };

  const handleDoubleClick = (item: any, key: string) => {
    if (key === 'aksi') return;
    let val = inlineEdits[item.id]?.[key] !== undefined ? inlineEdits[item.id][key] : item[key];
    if (typeof val === 'object' && val !== null) {
      val = JSON.stringify(val);
    }
    setEditingCell({ id: item.id, key, value: String(val || '') });
  };

  const handleInlineChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editingCell) return;
    setEditingCell({ ...editingCell, value: e.target.value });
  };

  const commitInlineEdit = () => {
    if (!editingCell) return;
    
    const originalItem = data.find(i => i.id === editingCell.id);
    let originalVal = originalItem ? originalItem[editingCell.key] : '';
    if (typeof originalVal === 'object' && originalVal !== null) {
      originalVal = JSON.stringify(originalVal);
    }
    originalVal = String(originalVal || '');

    if (editingCell.value === originalVal) {
      setInlineEdits(prev => {
        if (!prev[editingCell.id]) return prev;
        const rowEdits = { ...prev[editingCell.id] };
        delete rowEdits[editingCell.key];
        
        const newPrev = { ...prev };
        if (Object.keys(rowEdits).length === 0) {
          delete newPrev[editingCell.id];
        } else {
          newPrev[editingCell.id] = rowEdits;
        }
        return newPrev;
      });
    } else {
      setInlineEdits(prev => ({
        ...prev,
        [editingCell.id]: {
          ...(prev[editingCell.id] || {}),
          [editingCell.key]: editingCell.value
        }
      }));
    }
    setEditingCell(null);
  };

  const syncToBackend = async (newData: any[]) => {
    try {
      const res = await fetch(`/api/admin/save-data/${category}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: newData })
      });
      if (!res.ok) throw new Error("Gagal menyinkronkan data ke server");
    } catch(err) {
      console.error(err);
      alert("Peringatan: Gagal menyimpan data selamanya ke backend asli.");
    }
  };

  const handleSaveInlineEdits = async () => {
    try {
      let currentEdits = { ...inlineEdits };
      
      if (editingCell) {
         const originalItem = data.find(i => i.id === editingCell.id);
         let originalVal = originalItem ? originalItem[editingCell.key] : '';
         if (typeof originalVal === 'object' && originalVal !== null) {
           originalVal = JSON.stringify(originalVal);
         }
         originalVal = String(originalVal || '');

         if (editingCell.value !== originalVal) {
             currentEdits = {
               ...currentEdits,
               [editingCell.id]: {
                 ...(currentEdits[editingCell.id] || {}),
                 [editingCell.key]: editingCell.value
               }
             };
         }
      }

      // Terapkan semua edit ke data
      const newData = data.map(item => {
         if (currentEdits[item.id]) {
            return { ...item, ...currentEdits[item.id] };
         }
         return item;
      });

      setData(newData);
      await syncToBackend(newData);

      alert("Data berhasil diperbarui secara permanen!");
      
      setInlineEdits({});
      setEditingCell(null);
    } catch (error) {
      console.error("Gagal menyimpan perubahan:", error);
      alert("Gagal menyimpan perubahan. Coba lagi.");
    }
  };

  const renderCell = (item: any, colKey: string) => {
      if (editingCell && editingCell.id === item.id && editingCell.key === colKey) {
         return (
            <input 
              type="text"
              value={editingCell.value}
              onChange={handleInlineChange}
              onBlur={commitInlineEdit}
              onKeyDown={(e) => { 
                if (e.key === 'Enter') {
                   e.preventDefault();
                   e.currentTarget.blur();
                }
              }}
              autoFocus
              className="w-full min-w-[120px] px-2 py-1 text-sm border-b-2 border-purwa-green focus:outline-none bg-blue-50/50"
            />
         );
      }

      let val = item[colKey];
      let isEdited = false;
      if (inlineEdits[item.id] && inlineEdits[item.id][colKey] !== undefined) {
         val = inlineEdits[item.id][colKey];
         isEdited = true;
      }

      if (val === null || val === undefined) return <span className="text-slate-300">-</span>;
      
      let displayStr = '';
      if (typeof val === 'object') {
         if (Array.isArray(val)) {
            displayStr = val.map((v: any) => {
               if (typeof v === 'object' && v !== null) {
                  let s = v.nama || v.judul || v.name || v.title || v.label || v.text || v.url || v.id;
                  if (s !== undefined && s !== null) {
                    return typeof s === 'object' ? JSON.stringify(s) : String(s);
                  }
                  return JSON.stringify(v);
               }
               return String(v);
            }).join(', ');
         } else {
            let s = val.nama || val.judul || val.name || val.title || val.label || val.text || val.url || val.id;
            if (s !== undefined && s !== null) {
               displayStr = typeof s === 'object' ? JSON.stringify(s) : String(s);
            } else {
               displayStr = JSON.stringify(val);
            }
         }
      } else {
         displayStr = String(val);
      }
      
      if (colKey === 'id') {
         return <span className="inline-flex items-center font-mono text-xs font-medium text-slate-500 bg-slate-50 px-2 py-0.5 rounded border border-slate-200">#{displayStr.substring(0, 10)}</span>;
      }
      
      const isStatusOrCategory = ['kategori', 'peran', 'jenis_kelamin', 'status', 'role', 'type', 'tipe'].includes(colKey.toLowerCase());
      if (isStatusOrCategory) {
         return (
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
               isEdited 
                 ? 'bg-emerald-50 text-emerald-700 border-emerald-200/60' 
                 : 'bg-slate-100 text-slate-700 border-slate-200/60'
             } truncate max-w-[150px] capitalize tracking-wide`}>
             {displayStr}
            </span>
         );
      }

      const isImage = ['gambar', 'foto', 'image', 'thumbnail', 'ikon', 'icon'].includes(colKey.toLowerCase());
      if (isImage && typeof val === 'string' && val.match(/\.(jpeg|jpg|gif|png|svg|webp)$/i)) {
         return (
             <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-50">
                     <img src={val} alt="Preview" className="w-full h-full object-cover" />
                 </div>
                 <span className={`text-[13px] block max-w-[150px] truncate ${isEdited ? 'text-emerald-600 font-medium' : 'text-slate-600'}`} title={displayStr}>
                    {displayStr.split('/').pop()}
                 </span>
             </div>
         );
      }

      return (
         <span 
            className={`text-[13px] block max-w-[250px] leading-relaxed truncate ${isEdited ? 'text-emerald-600 font-medium' : 'text-slate-600 group-hover:text-slate-900 transition-colors'}`} 
            title={displayStr}
         >
            {displayStr}
         </span>
      );
  };

  const openCreateModal = () => {
    setViewMode('create');
    setFormData({});
    setSelectedItem(null);
  };

  const openEditModal = (item: EntityData) => {
    setViewMode('edit');
    setSelectedItem(item);
    setFormData(item);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus data ini secara permanen?")) {
      const newData = data.filter(d => d.id !== id);
      setData(newData);
      await syncToBackend(newData);
    }
  };

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    let newData = [...data];
    if (viewMode === 'create') {
      const newItem = {
        id: Math.random().toString(36).substr(2, 9),
        ...formData
      };
      newData = [...newData, newItem];
      setData(newData);
    } else if (viewMode === 'edit' && selectedItem) {
      newData = newData.map(d => d.id === selectedItem.id ? { ...d, ...formData } : d);
      setData(newData);
    }
    await syncToBackend(newData);
    setViewMode('list');
  };

  const columns = getColumns();

  return (
    <div className="w-full space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both">
      <MobileHeaderActions>
        {viewMode === 'list' ? (
          <>
            {Object.keys(inlineEdits).length > 0 ? (
              <button 
                onClick={handleSaveInlineEdits}
                className="flex items-center justify-center p-1.5 md:p-2 bg-purwa-green text-white rounded-lg hover:bg-emerald-600 transition-colors shadow-md shadow-purwa-green/20"
                title="Simpan Perubahan"
              >
                <Save size={18} />
              </button>
            ) : (
              <button 
                onClick={openCreateModal}
                className="flex items-center justify-center p-1.5 md:p-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors shadow-md shadow-slate-900/20"
                title="Tambah Data"
              >
                <Plus size={18} />
              </button>
            )}
            <button 
              onClick={loadData} 
              className="p-1.5 md:p-2 border border-slate-200 text-slate-600 rounded-lg bg-white hover:bg-slate-50 flex items-center justify-center transition-colors"
              title="Segarkan"
            >
               <RefreshCw size={18} />
            </button>
          </>
        ) : (
          <>
            <button 
              onClick={() => setViewMode('list')}
              className="flex items-center justify-center p-1.5 md:p-2 border border-slate-200 text-slate-600 rounded-lg bg-white hover:bg-slate-50 transition-colors shadow-sm"
              title="Batalkan"
            >
              <X size={18} />
            </button>
            <button 
              onClick={() => handleSave()}
              className="flex items-center justify-center p-1.5 md:p-2 bg-purwa-green text-white rounded-lg hover:bg-emerald-600 transition-colors shadow-md shadow-purwa-green/20"
              title="Simpan Data"
            >
              <Save size={18} />
            </button>
          </>
        )}
      </MobileHeaderActions>

      {viewMode === 'list' ? (
        <>
          <div className="hidden md:flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Database size={20} className="text-purwa-green" />
                <span className="text-sm font-bold text-purwa-green tracking-widest uppercase">Database Ekosistem</span>
              </div>
              <h1 className="text-3xl font-black tracking-tight text-slate-900 capitalize">Tabel {category}</h1>
              <p className="text-slate-500 mt-1">Mengelola direktori informasi untuk klaster {category}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={loadData} className="px-4 py-2 border border-slate-200 text-slate-700 rounded-xl text-sm bg-white hover:bg-slate-50 flex items-center gap-2 font-semibold shadow-sm transition-all hover:border-slate-300">
                 <RefreshCw size={16} /> Reload Data
              </button>
              
              {Object.keys(inlineEdits).length > 0 ? (
                <button 
                  onClick={handleSaveInlineEdits}
                  className="flex items-center gap-2 px-5 py-2 bg-purwa-green text-white font-semibold rounded-xl hover:bg-[#007050] transition-all shadow-md shadow-purwa-green/20"
                >
                  <Save size={18} /> Terapkan Modifikasi
                </button>
              ) : (
                <button 
                  onClick={openCreateModal}
                  className="flex items-center gap-2 px-5 py-2 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all shadow-md shadow-slate-900/10"
                >
                  <Plus size={18} /> Injeksi Data
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-0 md:mt-6">
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text"
                placeholder="Temukan data spesifik berdasarkan judul atau id..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-purwa-green focus:ring-2 focus:ring-purwa-green/20 text-sm font-medium transition-all shadow-sm"
              />
            </div>
            <div className="hidden md:block ml-auto w-full md:w-auto text-right md:text-left text-sm text-slate-500 font-medium">
              Total: <span className="text-slate-900">{filteredData.length} baris</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-soft overflow-hidden mt-4">
            <div className="overflow-x-auto relative">
              <table className="w-full text-left min-w-max border-collapse">
                 <thead>
                   <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                      {columns.map(col => (
                        <th key={col.key} className={`font-semibold p-4 ${col.key === 'aksi' ? 'sticky right-0 bg-slate-50 border-l border-slate-200 z-10 w-16 text-right shadow-[-4px_0_10px_-5px_rgba(0,0,0,0.05)]' : ''}`}>
                           {col.key === 'aksi' ? '' : col.label}
                        </th>
                      ))}
                   </tr>
                 </thead>
                 {loading ? (
                    <tbody>
                      <tr>
                        <td colSpan={columns.length} className="p-12 text-center">
                          <RefreshCw className="animate-spin mx-auto text-purwa-green mb-3" size={24} />
                          <p className="text-slate-500 font-medium text-sm">Menyelaraskan data...</p>
                        </td>
                      </tr>
                    </tbody>
                 ) : (
                    <tbody className="divide-y divide-slate-100">
                        {filteredData.length > 0 ? (
                           filteredData.map(item => (
                              <tr key={item.id} className="hover:bg-slate-50/80 transition-colors group">
                                 {columns.map(col => (
                                    <td 
                                      key={col.key} 
                                      onDoubleClick={() => handleDoubleClick(item, col.key)}
                                      className={`p-4 ${col.key === 'aksi' ? 'sticky right-0 text-right object-right bg-white border-l border-slate-100 group-hover:bg-slate-50 transition-colors z-10 shadow-[-4px_0_10px_-5px_rgba(0,0,0,0.05)]' : ''}`}
                                    >
                                       {col.key === 'aksi' ? (
                                           <div className="relative inline-flex items-center justify-end">
                                             <button 
                                               onClick={(e) => toggleMenu(e, item.id)} 
                                               className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-lg transition-all" 
                                             >
                                               <MoreVertical size={18} />
                                             </button>
                                             {activeMenu === item.id && menuPosition && (
                                               <div 
                                                 className="fixed w-44 bg-white rounded-xl shadow-lg border border-slate-100 py-1 z-[9999] animate-in fade-in zoom-in-95" 
                                                 style={{ top: menuPosition.top, right: menuPosition.right }}
                                                 onClick={(e) => e.stopPropagation()}
                                               >
                                                 <button 
                                                   onClick={() => { openEditModal(item); setActiveMenu(null); }} 
                                                   className="w-full text-left px-4 py-2.5 text-[13px] font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                                                 >
                                                   <Edit2 size={16} /> Ubah Baris
                                                 </button>
                                                 <button 
                                                   onClick={() => { handleDelete(item.id); setActiveMenu(null); }} 
                                                   className="w-full text-left px-4 py-2.5 text-[13px] font-medium text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                                                 >
                                                   <Trash2 size={16} /> Hapus Permanen
                                                 </button>
                                               </div>
                                             )}
                                           </div>
                                       ) : (
                                           renderCell(item, col.key)
                                       )}
                                    </td>
                                 ))}
                              </tr>
                           ))
                        ) : (
                           <tr>
                              <td colSpan={columns.length} className="p-12 text-center">
                                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                  <FileText className="text-slate-400" size={24} />
                                </div>
                                <p className="text-slate-900 font-bold mb-1">Direktori Kosong</p>
                                <p className="text-slate-500 text-sm">Tidak ada data ditemukan untuk kategori ini.</p>
                              </td>
                           </tr>
                        )}
                    </tbody>
                 )}
              </table>
            </div>
            {filteredData.length > 0 && <div className="p-3 border-t border-slate-100 bg-slate-50 flex items-center justify-center text-xs text-slate-500 font-medium">Klik ganda pada sel ditable untuk fitur ubah data inline (inline-edit)</div>}
          </div>
        </>
      ) : (
        <div className="w-full animate-in fade-in zoom-in-95 duration-300">
          <div className="hidden md:flex items-center justify-between pb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 capitalize tracking-tight">
                {viewMode === 'create' ? `Injeksi ${category}` : `Modifikasi ${category}`}
              </h1>
              <p className="text-slate-500 text-sm mt-1 font-medium">Panel modifikasi data struktur master.</p>
            </div>
            <button 
              onClick={() => setViewMode('list')}
              className="hidden md:flex items-center gap-2 px-4 py-2 font-medium text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all shadow-sm"
            >
              <X size={18} /> Batalkan
            </button>
          </div>

          <form onSubmit={handleSave} className="w-full pb-32">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.keys(data.length > 0 ? data[0] : formData).map(key => {
                const label = key.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
                const isTextArea = ['deskripsi', 'sejarah', 'tentang', 'informasi', 'cta', 'hak_akses'].includes(key);
                const isCustomSection = ['kontak', 'gambar', 'gallery', 'image', 'lokasi', 'location', 'fasilitas', 'facilities', 'testimoni', 'testimonials', 'daya_tarik', 'sorotan', 'highlights', 'voucher', 'promo_penginapan', 'promoPenginapan', 'voucher_produk', 'voucherProduk', 'informasi_penting', 'menu_satuan', 'menu_paket', 'pilihan_kamar', 'kamar', 'pilihan_tiket', 'tiket', 'pengisi_acara', 'jadwal_acara', 'tokoh', 'tokoh_terkait', 'kegiatan', 'aktivitas', 'varian', 'garansi', 'layanan_pengiriman', 'dimensi', 'toko_online', 'metode_pembayaran', 'pengikut'].includes(key);
                
                return (
                  <div key={key} className={isTextArea || isCustomSection ? "col-span-1 md:col-span-2 lg:col-span-3 border-b border-slate-100 pb-4 last:border-0" : "col-span-1"}>
                    <label className="block text-[13px] font-bold text-slate-700 mb-2 capitalize">{label}</label>
                    {key === 'kontak' ? (
                      <KontakInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} />
                    ) : ['gambar', 'gallery', 'image'].includes(key) ? (
                      <GambarInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} />
                    ) : ['lokasi', 'location'].includes(key) ? (
                      <LokasiInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} />
                    ) : ['fasilitas', 'facilities'].includes(key) ? (
                      <FasilitasInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} />
                    ) : ['daya_tarik', 'sorotan', 'highlights'].includes(key) ? (
                      <StringListInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} itemName={label} placeholderPrefix={label} />
                    ) : ['voucher', 'promo_penginapan', 'promoPenginapan', 'voucher_produk', 'voucherProduk'].includes(key) ? (
                      <VoucherInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} basePrice={getBasePrice()} />
                    ) : ['menu_satuan', 'menu_paket'].includes(key) ? (
                      <MenuInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} itemName={label} />
                    ) : ['kamar', 'pilihan_kamar'].includes(key) ? (
                      <KamarInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} />
                    ) : ['tiket', 'pilihan_tiket'].includes(key) ? (
                      <TiketInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} />
                    ) : ['pengisi_acara'].includes(key) ? (
                      <PengisiAcaraInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} itemName="Pengisi Acara" />
                    ) : ['jadwal_acara'].includes(key) ? (
                      <JadwalAcaraInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} itemName="Jadwal Acara" />
                    ) : ['tokoh', 'tokoh_terkait'].includes(key) ? (
                      <TokohInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} itemName={label} />
                    ) : ['kegiatan', 'aktivitas'].includes(key) ? (
                      <KegiatanInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} itemName={label} />
                    ) : ['varian'].includes(key) ? (
                      <VarianInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} itemName={label} />
                    ) : ['garansi'].includes(key) ? (
                      <GaransiInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} itemName={label} />
                    ) : ['layanan_pengiriman'].includes(key) ? (
                      <LayananPengirimanInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} itemName={label} />
                    ) : ['dimensi'].includes(key) ? (
                      <DimensiInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} />
                    ) : ['pengikut'].includes(key) ? (
                      <StringListInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} itemName="Pengikut (Username)" placeholderPrefix="Username akun" />
                    ) : ['toko_online'].includes(key) ? (
                      <TokoOnlineInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} itemName={label} />
                    ) : ['metode_pembayaran'].includes(key) ? (
                      <MetodePembayaranInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} itemName={label} />
                    ) : ['informasi_penting'].includes(key) ? (
                      <KeyValueInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} />
                    ) : ['testimoni', 'testimonials'].includes(key) ? (
                      <TestimoniInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val})} />
                    ) : isTextArea ? (
                      <textarea 
                        rows={4}
                        value={typeof formData[key] === 'object' ? JSON.stringify(formData[key], null, 2) : formData[key] || ''}
                        onChange={(e) => {
                          let val: any = e.target.value;
                          try {
                            if (val.startsWith('[') || val.startsWith('{')) val = JSON.parse(val);
                          } catch(e) {}
                          setFormData({...formData, [key]: val})
                        }}
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400 resize-none font-medium"
                        placeholder={`Isi bagian ${label.toLowerCase()}...`}
                      />
                    ) : ['harga', 'harga_normal', 'harga_promosi', 'price', 'normal_price', 'promo_price'].includes(key) ? (
                      <PriceInput value={formData[key]} onChange={(val) => setFormData({...formData, [key]: val ? Number(val) : 0})} placeholder={`Ketik ${label.toLowerCase()}...`} />
                    ) : (
                      <input 
                        type="text"
                        value={typeof formData[key] === 'object' ? JSON.stringify(formData[key]) : formData[key] || ''}
                        onChange={(e) => {
                          let val: any = e.target.value;
                          try {
                            if (val.startsWith('[') || val.startsWith('{')) val = JSON.parse(val);
                          } catch(e) {}
                          setFormData({...formData, [key]: val})
                        }}
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400 font-medium"
                        placeholder={`Ketik ${label.toLowerCase()}...`}
                      />
                    )}
                  </div>
                )
              })}
            </div>

            <div className="hidden md:flex justify-end pt-8 mt-8 border-t border-slate-100">
              <button 
                type="submit"
                className="px-8 py-3 font-semibold text-white bg-slate-900 rounded-xl hover:bg-slate-800 transition-all flex items-center gap-2 shadow-md shadow-slate-900/20"
              >
                <Save size={18} /> Simpan Entitas Terkini
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
