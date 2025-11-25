'use client';

import { useState, useEffect } from 'react';
import DataTable from '@/components/ui/datatable';
import axios from 'axios';

export default function LaporanPage() {
  const [activeTab, setActiveTab] = useState('jurnal');
  const [entries, setEntries] = useState([]);       // jurnal umum
  const [ledger, setLedger] = useState([]);         // buku besar

  useEffect(() => {
    async function fetchData() {
      const resJurnal = await axios.get('/api/jurnal');
      const resLedger = await axios.get('/api/buku-besar');

      setEntries(resJurnal.data);
      setLedger(resLedger.data);
    }

    fetchData();
  }, []);

  /** -------------------------------
   *  DEFINISI KOLOM UNTUK DATATABLE
   *  ------------------------------- */
  const jurnalColumns = [
    { key: 'created_at', label: 'Tanggal' },
    { key: 'nama_jurnal_umum', label: 'Nama Jurnal' },
    { key: 'debet', label: 'Debet' },
    { key: 'kredit', label: 'Kredit' },
    { key: 'id_akun', label: 'Akun' },
  ];

  const bukuBesarColumns = [
    { key: 'created_at', label: 'Tanggal' },
    { key: 'nama_buku_besar', label: 'Nama Buku Besar' },
    { key: 'debet', label: 'Debet' },
    { key: 'kredit', label: 'Kredit' },
    { key: 'saldo', label: 'Saldo' },
    { key: 'id_akun', label: 'Akun' },
  ];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8 text-foreground">Laporan</h1>

      <div className="bg-card text-card-foreground rounded-lg shadow-md overflow-hidden">

        {/* Tabs */}
        <div className="flex border-b border-border">
          <button
            onClick={() => setActiveTab('jurnal')}
            className={`px-6 py-3 font-medium transition-colors duration-200 ${activeTab === 'jurnal'
              ? 'bg-primary text-primary-foreground border-b-2 border-primary'
              : 'text-muted-foreground hover:text-foreground'
              }`}
          >
            Jurnal Umum
          </button>

          <button
            onClick={() => setActiveTab('buku-besar')}
            className={`px-6 py-3 font-medium transition-colors duration-200 ${activeTab === 'buku-besar'
              ? 'bg-primary text-primary-foreground border-b-2 border-primary'
              : 'text-muted-foreground hover:text-foreground'
              }`}
          >
            Buku Besar
          </button>
        </div>

        {/* Content */}
        <div className="p-6">

          {/* TAB JURNAL */}
          {activeTab === 'jurnal' && (
            <>
              <h2 className="text-xl font-semibold mb-4 text-foreground">Jurnal Umum</h2>
              <DataTable columns={jurnalColumns} data={entries} />
            </>
          )}

          {/* TAB BUKU BESAR */}
          {activeTab === 'buku-besar' && (
            <>
              <h2 className="text-xl font-semibold mb-4 text-foreground">Buku Besar</h2>
              <DataTable columns={bukuBesarColumns} data={ledger} />
            </>
          )}

        </div>
      </div>
    </div>
  );
}
