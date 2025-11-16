'use client';

import { useState, useEffect } from 'react';
import JournalTable from '../../components/JournalTable';

export default function LaporanPage() {
  const [activeTab, setActiveTab] = useState('jurnal');
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch('/api/jurnal');
      const data = await res.json();
      setEntries(data);
    }
    fetchData();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8 text-foreground">Laporan</h1>
      
      <div className="bg-card text-card-foreground rounded-lg shadow-md overflow-hidden">
        <div className="flex border-b border-border">
          <button
            onClick={() => setActiveTab('jurnal')}
            className={`px-6 py-3 font-medium transition-colors duration-200 ${
              activeTab === 'jurnal'
                ? 'bg-primary text-primary-foreground border-b-2 border-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Jurnal Umum
          </button>
        </div>
        
        <div className="p-6">
          {activeTab === 'jurnal' && (
            <div>
              <h2 className="text-xl font-semibold mb-4 text-foreground">Jurnal Umum</h2>
              <JournalTable entries={entries} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}