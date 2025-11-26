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
      const resLedger = await axios.get('/api/bukubesar');

      setEntries(resJurnal.data);
      setLedger(resLedger.data);
    }

    fetchData();
  }, []);

  /** -------------------------------
   *  DEFINISI KOLOM UNTUK DATATABLE
   *  ------------------------------- */
  const jurnalColumns = [
    { key: 'id', label: 'ID' },
    { key: 'date', label: 'Tanggal' },
    { key: 'account_number', label: 'No Akun' },
    { key: 'account_name', label: 'Nama Akun' },
    { key: 'name', label: 'Nama Transaksi' },
    { key: 'debit', label: 'Debit' },
    { key: 'credit', label: 'Kredit' },
  ];

  const bukuBesarColumns = [
    { key: 'id', label: 'ID' },
    { key: 'date', label: 'Tanggal' },
    { key: 'account_number', label: 'No Akun' },
    { key: 'account_name', label: 'Nama Akun' },
    { key: 'name', label: 'Uraian Transaksi' },
    { key: 'customer_name', label: 'Nama Pelanggan' },
    { key: 'debit', label: 'Debit' },
    { key: 'credit', label: 'Kredit' },
    { key: 'saldo', label: 'Saldo' },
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
            (() => {
              const rows = entries.map(e => ({
                id: e.id,
                date: new Date(e.created_at).toLocaleDateString('id-ID'),
                account_number: e.akun?.kode ?? '-',
                account_name: e.akun?.nama ?? '-',
                name: e.nama_jurnal_umum ?? '-',
                debit: `Rp ${Number(e.debet || 0).toLocaleString('id-ID')}`,
                credit: `Rp ${Number(e.kredit || 0).toLocaleString('id-ID')}`,
              }));
              const debitTotal = entries.reduce((sum, e) => sum + Number(e.debet || 0), 0);
              const creditTotal = entries.reduce((sum, e) => sum + Number(e.kredit || 0), 0);
              const footer = {
                account_name: 'Total',
                debit: `Rp ${debitTotal.toLocaleString('id-ID')}`,
                credit: `Rp ${creditTotal.toLocaleString('id-ID')}`,
              };
              return (
                <>
                  <h2 className="text-xl font-semibold mb-4 text-foreground">Jurnal Umum</h2>
                  <DataTable columns={jurnalColumns} data={rows} footer={footer} />
                </>
              );
            })()
          )}

          {/* TAB BUKU BESAR */}
          {activeTab === 'buku-besar' && (
            (() => {
              const rows = ledger.map(e => ({
                id: e.id,
                date: new Date(e.created_at).toLocaleDateString('id-ID'),
                account_number: e.akun?.kode ?? '-',
                account_name: e.akun?.nama ?? '-',
                name: e.nama_buku_besar ?? '-',
                customer_name: e.suppliers?.nama ?? '-',
                debit: `Rp ${Number(e.debet || 0).toLocaleString('id-ID')}`,
                credit: `Rp ${Number(e.kredit || 0).toLocaleString('id-ID')}`,
                saldo: `Rp ${Number(e.saldo || 0).toLocaleString('id-ID')}`,
              }));
              const saldoTotal = ledger.reduce((sum, e) => sum + Number(e.saldo || 0), 0);
              const footer = {
                customer_name: 'Total',
                saldo: `Rp ${saldoTotal.toLocaleString('id-ID')}`,
              };
              return (
                <>
                  <h2 className="text-xl font-semibold mb-4 text-foreground">Buku Besar</h2>
                  <DataTable columns={bukuBesarColumns} data={rows} footer={footer} />
                </>
              );
            })()
          )}

        </div>
      </div>
    </div>
  );
}
