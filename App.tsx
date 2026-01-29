
import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Image as ImageIcon, 
  Film, 
  Trash2, 
  Plus, 
  ShieldCheck,
  HardDrive,
  Menu
} from 'lucide-react';
import { MediaItem } from './types.ts';

const generateLocalThumb = (seed: string, type: 'image' | 'video') => {
  const colors = ['#4f46e5', '#7c3aed', '#db2777', '#2563eb', '#059669', '#d97706'];
  const hash = seed.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const color = colors[hash % colors.length];
  
  const svg = `
    <svg width="300" height="300" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="300" fill="${color}" />
      <path d="M150 100 L200 200 L100 200 Z" fill="white" opacity="0.3" />
      <circle cx="200" cy="120" r="20" fill="white" opacity="0.2" />
      <text x="50%" y="85%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="white" font-weight="bold" opacity="0.8">
        LOCAL ${type.toUpperCase()}
      </text>
    </svg>
  `;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};

const MOCK_DATA: MediaItem[] = [
  { id: '1', name: 'IMG_20240101.jpg', type: 'image', url: generateLocalThumb('1', 'image'), size: 2450000, date: Date.now() - 3600000, folderId: null, isLocked: false, isTrashed: false },
  { id: '2', name: 'MOV_Trip_Rec.mp4', type: 'video', url: generateLocalThumb('2', 'video'), size: 45000000, date: Date.now() - 86400000, folderId: null, isLocked: false, isTrashed: false },
  { id: '3', name: 'Vault_Backup_A.png', type: 'image', url: generateLocalThumb('3', 'image'), size: 1200000, date: Date.now() - 172800000, folderId: null, isLocked: false, isTrashed: false },
  { id: '4', name: 'Screen_Rec_Offline.mp4', type: 'video', url: generateLocalThumb('4', 'video'), size: 8500000, date: Date.now() - 500000, folderId: null, isLocked: false, isTrashed: false },
  { id: '5', name: 'Profile_Photo.jpg', type: 'image', url: generateLocalThumb('5', 'image'), size: 3400000, date: Date.now(), folderId: null, isLocked: false, isTrashed: false },
  { id: '6', name: 'Tutorial_Final.mp4', type: 'video', url: generateLocalThumb('6', 'video'), size: 120000000, date: Date.now() - 10000, folderId: null, isLocked: false, isTrashed: false },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'images' | 'videos' | 'trash'>('images');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    return MOCK_DATA.filter(item => {
      const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      if (activeTab === 'trash') return item.isTrashed && matchSearch;
      const matchType = activeTab === 'images' ? item.type === 'image' : item.type === 'video';
      return matchType && matchSearch && !item.isTrashed;
    });
  }, [activeTab, searchQuery]);

  return (
    <div className="app-wrapper">
      <div className="offline-tag">VAULT.IO — SECURE OFFLINE ARCHIVE</div>
      
      <header>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <ShieldCheck size={28} color="#6366f1" />
          <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Vault</span>
        </div>

        <div className="search-container">
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search vault..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <button className="btn-primary">
          Import
        </button>
      </header>

      <div className="main-content">
        <aside className="sidebar">
          <button 
            className={`nav-btn ${activeTab === 'images' ? 'active' : ''}`}
            onClick={() => setActiveTab('images')}
          >
            <ImageIcon size={20} /> Photos
          </button>
          <button 
            className={`nav-btn ${activeTab === 'videos' ? 'active' : ''}`}
            onClick={() => setActiveTab('videos')}
          >
            <Film size={20} /> Videos
          </button>
          <button 
            className={`nav-btn ${activeTab === 'trash' ? 'active' : ''}`}
            onClick={() => setActiveTab('trash')}
          >
            <Trash2 size={20} /> Trash
          </button>

          <div style={{ marginTop: 'auto', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', color: 'var(--text-dim)', marginBottom: '10px' }}>
              <HardDrive size={14} /> Local Storage
            </div>
            <div style={{ height: '6px', background: '#1e293b', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: '38%', height: '100%', background: 'var(--accent)' }} />
            </div>
            <div style={{ fontSize: '0.65rem', marginTop: '8px', color: 'var(--text-dim)', display: 'flex', justifyContent: 'space-between' }}>
              <span>3.8 GB used</span>
              <span>10 GB total</span>
            </div>
          </div>
        </aside>

        <section className="gallery-grid">
          {filtered.map(item => (
            <div key={item.id} className="media-card">
              <span className="type-pill">{item.type}</span>
              <img src={item.url} className="media-thumb" alt={item.name} />
              <div className="card-meta">
                <p className="card-name">{item.name}</p>
                <p className="card-size">{(item.size / 1024 / 1024).toFixed(1)} MB</p>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '5rem 2rem', opacity: 0.3 }}>
              <Plus size={64} strokeWidth={1} style={{ marginBottom: '1rem' }} />
              <p style={{ fontSize: '1.1rem' }}>No local files match your criteria.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default App;
